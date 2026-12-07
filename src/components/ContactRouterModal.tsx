import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const RECIPIENT_EMAIL = 'Vijay.balaji1527@gmail.com';

interface ContactRouterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INTENT_OPTIONS = [
  {
    title: 'AI / Data Science Internship',
    description: 'Summer or semester engineering roles in ML, NLP, or risk analytics.',
  },
  {
    title: 'Hackathon / Research Team',
    description: 'Collaborating on high-intensity builds, papers, or FinSec prototypes.',
  },
  {
    title: 'Live Project Walkthrough',
    description: 'Technical deep-dive into MailSentry AI or ScamTrace AI architecture.',
  },
];

const DOMAIN_OPTIONS = [
  {
    title: 'Cybersecurity & NLP',
    description: 'Phishing forensics, header verification, and adversarial text detection.',
  },
  {
    title: 'FinTech & Risk AI',
    description: 'Transaction graph anomaly tracking and scam intervention pipelines.',
  },
  {
    title: 'Full-Stack ML Prototyping',
    description: 'FastAPI inference backends paired with reactive Next.js/React UIs.',
  },
];

export const ContactRouterModal: React.FC<ContactRouterModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedIntent, setSelectedIntent] = useState<string>(
    INTENT_OPTIONS[0].title
  );
  const [selectedDomain, setSelectedDomain] = useState<string>(
    DOMAIN_OPTIONS[0].title
  );
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [fallbackRecommended, setFallbackRecommended] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const buildDraftParts = () => {
    const subject = `[${selectedIntent}] ${selectedDomain} — ${
      senderName.trim() || 'Portfolio Inquiry'
    }`;
    const bodyLines = [
      `Hi Vijay,`,
      ``,
      `Intent: ${selectedIntent}`,
      `Primary Domain: ${selectedDomain}`,
      senderName.trim() ? `Name: ${senderName.trim()}` : '',
      senderEmail.trim() ? `Reply Email: ${senderEmail.trim()}` : '',
      ``,
      `Project / Role Brief:`,
      brief.trim() || '(Let us schedule a quick technical conversation.)',
      ``,
      `Sent via Vijay B Portfolio Contact Router`,
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

    return {
      subject,
      body: bodyLines.join('\n'),
    };
  };

  const buildGmailComposeHref = () => {
    const { subject, body } = buildDraftParts();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      RECIPIENT_EMAIL
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const buildMailtoHref = () => {
    const { subject, body } = buildDraftParts();
    return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSendAutomatically = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitStatus('idle');
    setStatusMessage('');
    setFallbackRecommended(false);

    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedBrief = brief.trim();

    if (!trimmedName || !trimmedEmail || !trimmedBrief) {
      setSubmitStatus('error');
      setStatusMessage('Please fill in your name, email, and a brief note before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitStatus('error');
      setStatusMessage('Please enter a valid email address so Vijay can reply to you.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`,
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            _replyto: trimmedEmail,
            category: selectedIntent,
            domain: selectedDomain,
            message: trimmedBrief,
            _subject: `[${selectedIntent} · ${selectedDomain}] Portfolio Inquiry from ${trimmedName}`,
            _captcha: 'false',
          }),
        }
      );

      const rawText = await response.text().catch(() => '');
      let data: {
        success?: boolean | string;
        message?: string;
      } = {};
      if (rawText.trim()) {
        try {
          data = JSON.parse(rawText) as typeof data;
        } catch {
          data = {};
        }
      }

      const isExplicitFailure =
        data.success === false || data.success === 'false';

      if (!response.ok || isExplicitFailure) {
        setSubmitStatus('error');
        setFallbackRecommended(true);
        setStatusMessage(
          typeof data.message === 'string' && data.message.trim()
            ? data.message.trim()
            : 'Unable to complete automatic delivery right now. Please click "Open Pre-Filled Gmail" below to send directly.'
        );
        return;
      }

      setSubmitStatus('success');
      setFallbackRecommended(false);
      setStatusMessage(
        'Your routed inquiry has been delivered. Vijay will reply soon.'
      );
    } catch {
      setSubmitStatus('error');
      setFallbackRecommended(true);
      setStatusMessage(
        'Network issue while sending. Click "Open Pre-Filled Gmail" below to open a pre-filled Gmail compose tab.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitStatus('idle');
    setStatusMessage('');
    setFallbackRecommended(false);
    setSenderName('');
    setSenderEmail('');
    setBrief('');
    setStep(1);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-router-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl rounded-3xl border border-black/15 bg-white p-6 sm:p-8 text-[#111111] shadow-[0_32px_90px_rgba(0,0,0,0.3)] dark:border-white/15 dark:bg-[#0D1119] dark:text-white dark:shadow-[0_32px_90px_rgba(0,0,0,0.65)] max-h-[90vh] overflow-y-auto"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-4">
              <div>
                <div className="font-mono text-[11px] tracking-widest text-cyan-700 dark:text-cyan-300">
                  CONTACT ROUTER · STEP 0{step} OF 03
                </div>
                <h2
                  id="contact-router-title"
                  className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#111111] dark:text-white"
                >
                  {step === 1 && 'What brings you here?'}
                  {step === 2 && 'Which domain matches best?'}
                  {step === 3 && 'Send Directly or Open Mail App'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-full border border-black/15 bg-[#F6F5F1] p-2 text-zinc-700 hover:bg-black/10 hover:text-[#111111] dark:border-white/15 dark:bg-[#121723] dark:text-slate-300 dark:hover:bg-white/15 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1 rounded-full transition-colors ${
                    s <= step
                      ? 'bg-[#111111] dark:bg-cyan-300'
                      : 'bg-black/15 dark:bg-white/15'
                  }`}
                />
              ))}
            </div>

            {/* Step Bodies */}
            <div className="mt-6">
              {step === 1 && (
                <div className="grid grid-cols-1 gap-3">
                  {INTENT_OPTIONS.map((option) => {
                    const active = selectedIntent === option.title;
                    return (
                      <button
                        key={option.title}
                        type="button"
                        onClick={() => {
                          setSelectedIntent(option.title);
                          setStep(2);
                        }}
                        className={`flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white ${
                          active
                            ? 'border-[#111111]/60 bg-[#F6F5F1] dark:border-cyan-300/60 dark:bg-[#141A27]'
                            : 'border-black/10 bg-white hover:border-black/30 dark:border-white/10 dark:bg-[#121723] dark:hover:border-white/30'
                        }`}
                      >
                        <div>
                          <div className="text-sm sm:text-base font-semibold text-[#111111] dark:text-white">
                            {option.title}
                          </div>
                          <div className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-slate-300">
                            {option.description}
                          </div>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-300"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3">
                    {DOMAIN_OPTIONS.map((option) => {
                      const active = selectedDomain === option.title;
                      return (
                        <button
                          key={option.title}
                          type="button"
                          onClick={() => {
                            setSelectedDomain(option.title);
                            setStep(3);
                          }}
                          className={`flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white ${
                            active
                              ? 'border-[#111111]/60 bg-[#F6F5F1] dark:border-cyan-300/60 dark:bg-[#141A27]'
                              : 'border-black/10 bg-white hover:border-black/30 dark:border-white/10 dark:bg-[#121723] dark:hover:border-white/30'
                          }`}
                        >
                          <div>
                            <div className="text-sm sm:text-base font-semibold text-[#111111] dark:text-white">
                              {option.title}
                            </div>
                            <div className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-slate-300">
                              {option.description}
                            </div>
                          </div>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-300"
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-[#111111] dark:text-slate-400 dark:hover:text-white cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Back to Step 1</span>
                  </button>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5">
                  {submitStatus === 'success' ? (
                    <div className="rounded-2xl border border-emerald-600/30 bg-emerald-50 p-6 text-center space-y-3 dark:border-emerald-400/30 dark:bg-emerald-500/10">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#111111] dark:text-white">
                        Message Sent
                      </h3>
                      <p className="text-sm text-zinc-700 dark:text-slate-200 max-w-md mx-auto">
                        {statusMessage}
                      </p>
                      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={handleReset}
                          className="rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-mono text-[#111111] hover:border-black/40 dark:border-white/20 dark:bg-[#121723] dark:text-white dark:hover:border-white/40 cursor-pointer"
                        >
                          Send Another Message
                        </button>
                        <button
                          type="button"
                          onClick={onClose}
                          className="rounded-full bg-[#111111] px-5 py-2 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-[#07090E] dark:hover:bg-slate-200 cursor-pointer"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSendAutomatically} className="space-y-4">
                      {/* Selection Summary */}
                      <div className="rounded-2xl border border-black/10 bg-[#F6F5F1] p-3.5 text-xs dark:border-white/10 dark:bg-[#121723]">
                        <div className="font-mono text-[10px] text-zinc-500 dark:text-slate-400">
                          ROUTED BRIEF SUMMARY
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[#111111] dark:text-white">
                          <span className="font-semibold">{selectedIntent}</span>
                          <span className="text-zinc-400 dark:text-slate-500" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-semibold text-cyan-700 dark:text-cyan-200">
                            {selectedDomain}
                          </span>
                        </div>
                      </div>

                      {/* Inputs */}
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <label className="block space-y-1.5">
                          <span className="text-xs font-medium text-zinc-800 dark:text-slate-200">
                            Your Name
                          </span>
                          <input
                            type="text"
                            required
                            maxLength={120}
                            value={senderName}
                            onChange={(e) => {
                              setSenderName(e.target.value);
                              if (submitStatus === 'error') setSubmitStatus('idle');
                            }}
                            placeholder="e.g., Ananya Rao"
                            className="w-full rounded-xl border border-black/15 bg-[#F6F5F1] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-zinc-400 focus:border-[#111111] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#07090E] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-300 dark:focus:bg-[#0A0E17]"
                          />
                        </label>

                        <label className="block space-y-1.5">
                          <span className="text-xs font-medium text-zinc-800 dark:text-slate-200">
                            Your Email
                          </span>
                          <input
                            type="email"
                            required
                            maxLength={160}
                            value={senderEmail}
                            onChange={(e) => {
                              setSenderEmail(e.target.value);
                              if (submitStatus === 'error') setSubmitStatus('idle');
                            }}
                            placeholder="you@company.com"
                            className="w-full rounded-xl border border-black/15 bg-[#F6F5F1] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-zinc-400 focus:border-[#111111] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#07090E] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-300 dark:focus:bg-[#0A0E17]"
                          />
                        </label>
                      </div>

                      <label className="block space-y-1.5">
                        <span className="text-xs font-medium text-zinc-800 dark:text-slate-200">
                          Project / Role Brief
                        </span>
                        <textarea
                          rows={3}
                          required
                          maxLength={2000}
                          value={brief}
                          onChange={(e) => {
                            setBrief(e.target.value);
                            if (submitStatus === 'error') setSubmitStatus('idle');
                          }}
                          placeholder="Share internship timeline, hackathon problem statement, or walkthrough focus..."
                          className="w-full rounded-xl border border-black/15 bg-[#F6F5F1] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-zinc-400 focus:border-[#111111] focus:bg-white focus:outline-none resize-none dark:border-white/15 dark:bg-[#07090E] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-300 dark:focus:bg-[#0A0E17]"
                        />
                      </label>

                      {submitStatus === 'error' && statusMessage && (
                        <div
                          role="status"
                          className="flex flex-col gap-2 rounded-xl border border-black/15 bg-[#F6F5F1] p-3.5 text-xs text-zinc-700 dark:border-white/15 dark:bg-[#121723] dark:text-slate-200"
                        >
                          <div className="flex items-start gap-2.5">
                            <Mail
                              className="h-4 w-4 mt-0.5 shrink-0 text-cyan-700 dark:text-cyan-300"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed">{statusMessage}</span>
                          </div>
                          {fallbackRecommended && (
                            <div className="flex flex-wrap items-center gap-4 pl-6">
                              <a
                                href={buildGmailComposeHref()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-800 hover:text-[#111111] dark:text-cyan-300 dark:hover:text-white underline underline-offset-4"
                              >
                                <span>Open Pre-Filled Gmail →</span>
                              </a>
                              <a
                                href={buildMailtoHref()}
                                className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-600 hover:text-[#111111] dark:text-slate-400 dark:hover:text-white underline underline-offset-4"
                              >
                                <span>or open via mailto</span>
                              </a>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Primary Automatic Send + Pre-Filled Gmail / Mailto Fallback */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-[#111111] dark:text-slate-400 dark:hover:text-white cursor-pointer"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Back</span>
                        </button>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={buildGmailComposeHref()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                              fallbackRecommended
                                ? 'border-cyan-700/60 bg-cyan-50 text-cyan-900 hover:bg-cyan-100 dark:border-cyan-300/70 dark:bg-cyan-500/15 dark:text-cyan-100 dark:hover:bg-cyan-500/25'
                                : 'border-black/15 bg-[#F6F5F1] text-[#111111] hover:border-black/40 dark:border-white/15 dark:bg-[#121723] dark:text-white dark:hover:border-white/40'
                            }`}
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Open Pre-Filled Gmail</span>
                          </a>

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-60 dark:bg-white dark:text-[#07090E] dark:hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2
                                  className="h-4 w-4 animate-spin"
                                  aria-hidden="true"
                                />
                                <span>Sending...</span>
                              </>
                            ) : (
                              <>
                                <Send className="h-4 w-4" aria-hidden="true" />
                                <span>Send Message</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <a
                          href={buildMailtoHref()}
                          className="font-mono text-[11px] text-zinc-500 hover:text-[#111111] dark:text-slate-400 dark:hover:text-slate-200 underline underline-offset-4"
                        >
                          Prefer desktop mail app? Open via mailto
                        </a>
                      </div>
                    </form>
                  )}

                  {/* Social Channels */}
                  <div className="border-t border-black/10 dark:border-white/10 pt-4">
                    <div className="mb-2.5 font-mono text-[11px] text-zinc-500 dark:text-slate-400">
                      SOCIAL LINKS
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy('linkedin', PROFILE.linkedinUrl)}
                        className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#F6F5F1] px-3.5 py-2 font-mono text-xs text-[#111111] hover:border-black/35 dark:border-white/15 dark:bg-[#121723] dark:text-white dark:hover:border-white/35 transition-colors cursor-pointer"
                      >
                        {copiedKey === 'linkedin' ? (
                          <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-zinc-500 dark:text-slate-400" aria-hidden="true" />
                        )}
                        <span>
                          {copiedKey === 'linkedin'
                            ? 'Copied LinkedIn URL!'
                            : 'LinkedIn Profile'}
                        </span>
                      </button>

                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-[#F6F5F1] px-3.5 py-2 font-mono text-xs font-semibold text-[#111111] hover:border-black/35 dark:border-white/15 dark:bg-[#121723] dark:text-white dark:hover:border-white/35 transition-colors"
                      >
                        <span>Open LinkedIn</span>
                        <ExternalLink className="h-3 w-3 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy('github', PROFILE.githubUrl)}
                        className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#F6F5F1] px-3.5 py-2 font-mono text-xs text-[#111111] hover:border-black/35 dark:border-white/15 dark:bg-[#121723] dark:text-white dark:hover:border-white/35 transition-colors cursor-pointer"
                      >
                        {copiedKey === 'github' ? (
                          <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-zinc-500 dark:text-slate-400" aria-hidden="true" />
                        )}
                        <span>
                          {copiedKey === 'github'
                            ? 'Copied GitHub URL!'
                            : 'GitHub (@vijay07-srm)'}
                        </span>
                      </button>

                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-[#F6F5F1] px-3.5 py-2 font-mono text-xs font-semibold text-[#111111] hover:border-black/35 dark:border-white/15 dark:bg-[#121723] dark:text-white dark:hover:border-white/35 transition-colors"
                      >
                        <span>Open GitHub</span>
                        <ExternalLink className="h-3 w-3 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
