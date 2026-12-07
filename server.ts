import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Load .env and .env.local without overriding platform-injected secrets
dotenv.config();
dotenv.config({ path: '.env.local', override: false });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DESTINATION_EMAIL = 'Vijay.balaji1527@gmail.com';
const DEFAULT_FROM_EMAIL = 'onboarding@resend.dev';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Lightweight in-memory sliding-window rate limiter per IP
const rateLimitMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateLimitMap.size > 500) {
    for (const [key, times] of rateLimitMap.entries()) {
      const active = times.filter((t) => now - t < RATE_WINDOW_MS);
      if (active.length === 0) {
        rateLimitMap.delete(key);
      } else {
        rateLimitMap.set(key, active);
      }
    }
  }
  const timestamps = (rateLimitMap.get(ip) || []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

function sanitizeHeaderLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]+/g, ' ').trim();
}

function normalizeEnvValue(raw: string | undefined): string {
  if (!raw) return '';
  return raw.trim().replace(/^["']|["']$/g, '').trim();
}

function refreshEnvIfUnset(): void {
  const currentKey = normalizeEnvValue(process.env.RESEND_API_KEY);
  if (!currentKey || currentKey === 'MY_RESEND_API_KEY') {
    if (fs.existsSync(path.resolve(process.cwd(), '.env'))) {
      dotenv.config({ path: '.env', override: true });
    }
    if (fs.existsSync(path.resolve(process.cwd(), '.env.local'))) {
      dotenv.config({ path: '.env.local', override: true });
    }
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getResendApiKey(): string {
  refreshEnvIfUnset();
  const key = normalizeEnvValue(process.env.RESEND_API_KEY);
  if (!key || key === 'MY_RESEND_API_KEY') return '';
  return key;
}

function getContactFromEmail(): string {
  refreshEnvIfUnset();
  const from = normalizeEnvValue(process.env.CONTACT_FROM_EMAIL);
  if (!from || from === 'MY_CONTACT_FROM_EMAIL') {
    return DEFAULT_FROM_EMAIL;
  }
  return sanitizeHeaderLine(from) || DEFAULT_FROM_EMAIL;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));
  app.use(express.urlencoded({ extended: false, limit: '16kb' }));

  app.get('/api/contact/health', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const configured = Boolean(getResendApiKey());
    return res.status(200).json({
      ok: true,
      configured,
      destination: DESTINATION_EMAIL,
      from: getContactFromEmail(),
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');

    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      return res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        fallbackToMailto: true,
        error:
          'Too many submissions in a short window. Please wait a few minutes or launch the pre-filled email fallback below.',
      });
    }

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Invalid request payload. Expected JSON or form-encoded body.',
      });
    }

    const body = req.body as Record<string, unknown>;
    const rawName = body.name ?? body.senderName;
    const rawEmail = body.email ?? body.senderEmail;
    const rawIntent = body.intent;
    const rawDomain = body.domain;
    const rawBrief = body.brief ?? body.message;

    const name = typeof rawName === 'string' ? sanitizeHeaderLine(rawName) : '';
    const email = typeof rawEmail === 'string' ? sanitizeHeaderLine(rawEmail) : '';
    const intent =
      typeof rawIntent === 'string' && sanitizeHeaderLine(rawIntent)
        ? sanitizeHeaderLine(rawIntent)
        : 'Portfolio Inquiry';
    const domain =
      typeof rawDomain === 'string' && sanitizeHeaderLine(rawDomain)
        ? sanitizeHeaderLine(rawDomain)
        : 'General';
    const brief = typeof rawBrief === 'string' ? rawBrief.trim() : '';

    if (!name || name.length > 120) {
      return res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please enter your name (up to 120 characters).',
      });
    }

    if (!email || email.length > 160 || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please enter a valid email address.',
      });
    }

    if (intent.length > 120 || domain.length > 120) {
      return res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Inquiry intent or domain selection exceeds maximum length.',
      });
    }

    if (!brief || brief.length > 2000) {
      return res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please include a brief message (up to 2000 characters).',
      });
    }

    const resendApiKey = getResendApiKey();
    if (!resendApiKey) {
      return res.status(500).json({
        ok: false,
        code: 'MISSING_RESEND_API_KEY',
        fallbackToMailto: true,
        error:
          'Server RESEND_API_KEY is not configured in environment secrets. Add RESEND_API_KEY in Settings -> Secrets, or use the Open Pre-Filled Email fallback below.',
      });
    }

    const fromAddress = getContactFromEmail();
    const subject = `[${intent}] ${domain} — ${name}`;
    const textBody = [
      'New Contact Router submission from your portfolio:',
      '',
      `Intent: ${intent}`,
      `Primary Domain: ${domain}`,
      `Name: ${name}`,
      `Reply Email: ${email}`,
      '',
      'Project / Role Brief:',
      brief,
    ].join('\n');

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #111827; line-height: 1.6; max-width: 600px;">
        <h2 style="margin: 0 0 12px; font-size: 18px;">New Portfolio Contact Router Inquiry</h2>
        <p style="margin: 4px 0;"><strong>Intent:</strong> ${escapeHtml(intent)}</p>
        <p style="margin: 4px 0;"><strong>Domain:</strong> ${escapeHtml(domain)}</p>
        <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 4px 0;"><strong>Reply Email:</strong> ${escapeHtml(email)}</p>
        <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
        <p style="margin: 0 0 6px;"><strong>Project / Role Brief:</strong></p>
        <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(brief)}</p>
      </div>
    `.trim();

    try {
      const upstream = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [DESTINATION_EMAIL],
          reply_to: email,
          subject,
          text: textBody,
          html: htmlBody,
        }),
        signal: AbortSignal.timeout(10000),
      });

      const rawUpstream = await upstream.text().catch(() => '');
      let payload: { id?: string; message?: string; error?: string; name?: string } = {};
      if (rawUpstream) {
        try {
          payload = JSON.parse(rawUpstream) as typeof payload;
        } catch {
          payload = {};
        }
      }

      if (!upstream.ok) {
        const rawDetail =
          (typeof payload.message === 'string' && payload.message.trim()) ||
          (typeof payload.error === 'string' && payload.error.trim()) ||
          rawUpstream.trim();
        const detail = rawDetail ? sanitizeHeaderLine(rawDetail).slice(0, 260) : '';
        console.error(`[contact] Resend rejected send (HTTP ${upstream.status}): ${detail}`);
        return res.status(502).json({
          ok: false,
          code: 'RESEND_UPSTREAM_ERROR',
          upstreamStatus: upstream.status,
          fallbackToMailto: true,
          error: detail
            ? `Resend rejected automatic delivery (HTTP ${upstream.status}): ${detail}`
            : `Email delivery service returned HTTP ${upstream.status}. Please use the pre-filled email fallback below.`,
        });
      }

      return res.status(200).json({
        ok: true,
        id: payload.id || 'dispatched',
        to: DESTINATION_EMAIL,
        message: 'Message Sent',
      });
    } catch (err) {
      const reason =
        err instanceof Error && err.name === 'TimeoutError'
          ? 'Timed out waiting for api.resend.com.'
          : 'Network error reaching api.resend.com.';
      console.error(`[contact] ${reason}`);
      return res.status(502).json({
        ok: false,
        code: 'RESEND_NETWORK_ERROR',
        fallbackToMailto: true,
        error: `${reason} Please use the pre-filled email fallback below.`,
      });
    }
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(404).json({
      ok: false,
      code: 'API_ROUTE_NOT_FOUND',
      error: 'API endpoint not found or unsupported HTTP method.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
