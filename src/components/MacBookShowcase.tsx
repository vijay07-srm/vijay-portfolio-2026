import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Laptop,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

type FeaturedBuildId = 'mailsentry' | 'scamtrace';

interface FeaturedBuild {
  id: FeaturedBuildId;
  caseStudyId: string;
  badge: string;
  title: string;
  subtitle: string;
  summary: string;
  metrics: { label: string; value: string; tone: 'emerald' | 'amber' | 'neutral' }[];
  pipeline: string[];
  stack: string[];
  doorTarget: string;
}

const FEATURED_BUILDS: Record<FeaturedBuildId, FeaturedBuild> = {
  mailsentry: {
    id: 'mailsentry',
    caseStudyId: 'mailsentry-ai',
    badge: 'SIH PROTOTYPE · NOV 2026',
    title: 'MAILSENTRY AI',
    subtitle: 'Email Threat Detection & Forensic Intelligence',
    summary:
      'Real-time phishing defense engine inspecting raw SMTP envelopes, SPF/DKIM mismatches, and adversarial NLP lures before inbox delivery.',
    metrics: [
      { label: 'THREAT SCORE', value: '96 / 100 CRITICAL', tone: 'amber' },
      { label: 'HEADER VERDICT', value: 'SPF / DKIM FAIL', tone: 'amber' },
      { label: 'INFERENCE', value: '18 ms · FASTAPI', tone: 'emerald' },
    ],
    pipeline: [
      'Envelope Header Parser -> Return-Path & Domain Delta Check',
      'Transformer NLP Classifier -> Urgency & Credential Harvest Scoring',
      'Forensic Payload Report -> Automated SOC Quarantine Signal',
    ],
    stack: ['Python', 'NLP', 'FastAPI', 'Next.js', 'Cybersecurity'],
    doorTarget: '#doors',
  },
  scamtrace: {
    id: 'scamtrace',
    caseStudyId: 'scamtrace-ai',
    badge: 'ORIGINS 2026 · FINSEC TRACK',
    title: 'SCAMTRACE AI',
    subtitle: 'Scam Detection & Transaction Risk Intelligence',
    summary:
      'Multi-signal FinSec intelligence prototype linking suspicious SMS/URL lures, payee VPAs, and velocity anomalies to halt fraud pre-settlement.',
    metrics: [
      { label: 'CHAIN CORRELATION', value: '3-HOP GRAPH', tone: 'neutral' },
      { label: 'INTERVENTION', value: 'HOLD & ALERT', tone: 'amber' },
      { label: 'LATENCY', value: '12 ms EDGE', tone: 'emerald' },
    ],
    pipeline: [
      'Node 01 · Inbound Lure & Lookalike Domain Extraction',
      'Node 02 · Mule Payee Graph & Velocity Anomaly Link',
      'Node 03 · Pre-Transfer Risk Gate & User Warning Prompt',
    ],
    stack: ['Python', 'Machine Learning', 'FinSec', 'Risk Scoring'],
    doorTarget: '#doors',
  },
};

interface MacBookShowcaseProps {
  onOpenCaseStudy?: (studyId: string) => void;
}

export const MacBookShowcase: React.FC<MacBookShowcaseProps> = ({
  onOpenCaseStudy,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [activeBuild, setActiveBuild] = useState<FeaturedBuildId>('mailsentry');
  const [lidMode, setLidMode] = useState<'auto' | 'open' | 'closed'>('auto');
  const [isLidVisuallyOpen, setIsLidVisuallyOpen] = useState(true);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 94%', 'end 20%'],
  });

  const scrollAngle = useTransform(scrollYProgress, [0, 0.42], [-60, 0]);
  const flyOverRotateX = useTransform(scrollYProgress, [0, 0.45, 1], [12, 0, -4]);
  const flyOverScale = useTransform(scrollYProgress, [0, 0.42, 1], [0.94, 1, 0.985]);
  const flyOverY = useTransform(scrollYProgress, [0, 0.45, 1], [30, 0, -14]);

  const lidRotateX = useSpring(prefersReducedMotion ? 0 : -60, {
    stiffness: 155,
    damping: 24,
    mass: 0.72,
  });

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 160, damping: 24, mass: 0.65 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 160, damping: 24, mass: 0.65 });

  const cursorRotateY = useTransform(smoothPointerX, [-0.5, 0.5], [-4, 4]);
  const cursorRotateX = useTransform(smoothPointerY, [-0.5, 0.5], [3, -3]);

  const screenOpacity = useTransform(lidRotateX, [-76, -32, 0], [0.24, 0.8, 1]);
  const glassSheenOpacity = useTransform(lidRotateX, [-76, 0], [0.42, 0.12]);

  useEffect(() => {
    if (prefersReducedMotion) {
      lidRotateX.set(0);
      setIsLidVisuallyOpen(true);
      return;
    }

    if (lidMode === 'open') {
      lidRotateX.set(0);
      setIsLidVisuallyOpen(true);
      return;
    }

    if (lidMode === 'closed') {
      lidRotateX.set(-72);
      setIsLidVisuallyOpen(false);
      return;
    }

    const syncAngle = (val: number) => {
      lidRotateX.set(val);
      setIsLidVisuallyOpen(val > -34);
    };

    syncAngle(scrollAngle.get());
    const unsubscribe = scrollAngle.on('change', syncAngle);
    return () => unsubscribe();
  }, [lidMode, lidRotateX, prefersReducedMotion, scrollAngle]);

  const handleToggleLid = () => {
    setLidMode(isLidVisuallyOpen ? 'closed' : 'open');
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(px);
    pointerY.set(py);
  };

  const handleStagePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const build = FEATURED_BUILDS[activeBuild];

  return (
    <section
      ref={sectionRef}
      id="showcase"
      aria-label="Interactive MacBook system showcase"
      className="relative mx-auto max-w-7xl overflow-x-clip px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Header Row */}
      <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-zinc-500 dark:text-cyan-300">
            <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
            <span>HARDWARE-ACCELERATED BUILD STAGE</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111111] dark:text-white text-balance">
            Flagship systems,{' '}
            <span className="font-serif italic font-semibold text-zinc-600 dark:text-cyan-200">
              framed in motion.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-slate-300">
            Scroll to glide the MacBook display open—or switch between MailSentry AI
            and ScamTrace AI and open full chained case studies.
          </p>
        </div>

        {/* Lid Controls */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleToggleLid}
            aria-pressed={!isLidVisuallyOpen}
            className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-2 font-mono text-xs font-semibold text-white shadow-[0_8px_20px_rgba(17,17,17,0.16)] hover:bg-zinc-800 dark:bg-white dark:text-[#07090E] dark:shadow-[0_8px_20px_rgba(255,255,255,0.12)] dark:hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{isLidVisuallyOpen ? 'Close Lid' : 'Open Lid'}</span>
          </button>

          {lidMode !== 'auto' && (
            <button
              type="button"
              onClick={() => setLidMode('auto')}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-2 font-mono text-xs font-medium text-[#111111] hover:border-black/40 dark:border-white/15 dark:bg-[#0D1119] dark:text-slate-200 dark:hover:border-white/40 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Sync Scroll</span>
            </button>
          )}
        </div>
      </div>

      {/* ================= CENTERED 3D FLY-OVER MACBOOK PRO STAGE ================= */}
      <div
        ref={stageRef}
        onPointerMove={handleStagePointerMove}
        onPointerLeave={handleStagePointerLeave}
        className="relative mx-auto w-full max-w-[920px] [perspective:2200px]"
      >
        {/* Subtle Spatial Floor Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 bottom-2 h-24 rounded-full bg-radial from-sky-500/10 via-slate-400/5 to-transparent dark:from-cyan-400/12 dark:via-slate-500/5 blur-2xl"
        />

        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  y: flyOverY,
                  scale: flyOverScale,
                  rotateX: flyOverRotateX,
                  transformStyle: 'preserve-3d',
                }
          }
          className="will-change-transform"
        >
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX: cursorRotateX,
                    rotateY: cursorRotateY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="[perspective:2200px] will-change-transform"
          >
            {/* Top Hinged Aluminum & Glass Display Lid */}
            <motion.div
              style={{
                rotateX: lidRotateX,
                transformOrigin: 'bottom center',
                transformStyle: 'preserve-3d',
              }}
              className="relative mx-auto w-[96%] sm:w-[92%] will-change-transform"
            >
              {/* Outer Anodized Space-Black Aluminum Rim */}
              <div className="relative rounded-t-2xl sm:rounded-t-[26px] rounded-b-sm border border-[#2F3544] bg-gradient-to-b from-[#232834] via-[#151923] to-[#0D1017] p-2 sm:p-3.5 shadow-[0_32px_75px_-22px_rgba(0,0,0,0.65)] dark:shadow-[0_32px_75px_-22px_rgba(0,0,0,0.85)]">
                {/* Camera Notch & Sensor */}
                <div
                  aria-hidden="true"
                  className="mx-auto mb-1.5 sm:mb-2 flex h-3 w-20 items-center justify-center rounded-b-lg bg-[#07090E]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700 ring-1 ring-white/10" />
                </div>

                {/* Glass Display Surface */}
                <motion.div
                  style={{ opacity: screenOpacity }}
                  className="relative overflow-hidden rounded-lg sm:rounded-xl border border-white/10 bg-[#0B0E16] text-white"
                >
                  {/* Subtle Glass Reflection Sheen */}
                  <motion.div
                    aria-hidden="true"
                    style={{ opacity: glassSheenOpacity }}
                    className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/8 to-white/20"
                  />

                  {/* macOS-style Window Bar & Build Tabs */}
                  <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#121723] px-3.5 py-2.5 sm:px-5">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/75" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                      </div>
                      <span className="hidden sm:inline font-mono text-[11px] text-slate-400">
                        vijay-b / security-telemetry.app
                      </span>
                    </div>

                    {/* Project Tab Switcher */}
                    <div
                      role="tablist"
                      aria-label="Featured projects in MacBook showcase"
                      className="flex items-center gap-1 rounded-full border border-white/10 bg-[#090C13] p-1"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeBuild === 'mailsentry'}
                        onClick={() => setActiveBuild('mailsentry')}
                        className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          activeBuild === 'mailsentry'
                            ? 'bg-white text-[#07090E] font-semibold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        MailSentry AI
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeBuild === 'scamtrace'}
                        onClick={() => setActiveBuild('scamtrace')}
                        className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          activeBuild === 'scamtrace'
                            ? 'bg-white text-[#07090E] font-semibold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        ScamTrace AI
                      </button>
                    </div>
                  </div>

                  {/* Screen Viewport Content */}
                  <div className="relative z-20 p-4 sm:p-6 lg:p-8">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={build.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-5"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div className="space-y-1">
                            <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-emerald-300">
                              {build.id === 'mailsentry' ? (
                                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                              <span>{build.badge}</span>
                            </div>
                            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                              {build.title}
                            </h3>
                            <p className="font-serif italic text-base sm:text-lg text-cyan-200">
                              {build.subtitle}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 self-start shrink-0">
                            {onOpenCaseStudy && (
                              <button
                                type="button"
                                onClick={() => onOpenCaseStudy(build.caseStudyId)}
                                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#07090E] hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                              >
                                <span>Open Case Study</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            )}
                            <a
                              href={PROFILE.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] text-white hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
                            >
                              <span>GitHub</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                            <a
                              href={build.doorTarget}
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] text-white hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
                            >
                              <span>Door 01</span>
                              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>

                        <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-slate-300">
                          {build.summary}
                        </p>

                        {/* 3-Column Live Snapshot Metrics */}
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                          {build.metrics.map((m) => (
                            <div
                              key={m.label}
                              className="rounded-xl border border-white/10 bg-[#121723] p-3.5"
                            >
                              <div className="font-mono text-[10px] tracking-wider text-slate-400">
                                {m.label}
                              </div>
                              <div
                                className={`mt-1 flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums ${
                                  m.tone === 'amber'
                                    ? 'text-amber-300'
                                    : m.tone === 'emerald'
                                    ? 'text-emerald-300'
                                    : 'text-white'
                                }`}
                              >
                                {m.tone === 'amber' ? (
                                  <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                ) : (
                                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                )}
                                <span>{m.value}</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Execution Pipeline Console */}
                        <div className="rounded-xl border border-white/10 bg-[#07090E] p-3.5 sm:p-4 font-mono text-[11px] text-slate-300 space-y-2">
                          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-slate-400">
                            <span className="inline-flex items-center gap-1.5">
                              <Terminal className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                              <span>DETECTION PIPELINE</span>
                            </span>
                            <span className="text-[10px] text-emerald-300">LIVE SPEC</span>
                          </div>
                          {build.pipeline.map((step, index) => (
                            <div key={step} className="flex items-start gap-2.5">
                              <span className="text-slate-500 tabular-nums">
                                0{index + 1}
                              </span>
                              <span className="leading-relaxed text-slate-200">{step}</span>
                            </div>
                          ))}
                        </div>

                        {/* Clean Unboxed Stack Metadata */}
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-slate-400">
                          {build.stack.map((tech, idx) => (
                            <React.Fragment key={tech}>
                              <span className="text-slate-200">{tech}</span>
                              {idx < build.stack.length - 1 && (
                                <span className="text-slate-600" aria-hidden="true">
                                  ·
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Metallic Hinge & Lower Aluminum Unibody Base */}
            <div className="relative z-10 mx-auto w-full">
              <div
                aria-hidden="true"
                className="mx-auto h-1.5 sm:h-2 w-[78%] rounded-b-sm bg-gradient-to-r from-[#0B0E16] via-[#2D3446] to-[#0B0E16]"
              />
              <button
                type="button"
                onClick={handleToggleLid}
                aria-label={
                  isLidVisuallyOpen
                    ? 'Close MacBook showcase lid'
                    : 'Open MacBook showcase lid'
                }
                className="group relative flex h-4 sm:h-5 w-full items-start justify-center rounded-b-2xl rounded-t-[4px] border-t border-white/15 bg-gradient-to-b from-[#2B3140] via-[#1B202C] to-[#0E1118] shadow-[0_22px_40px_-14px_rgba(0,0,0,0.5)] dark:shadow-[0_22px_40px_-14px_rgba(0,0,0,0.85)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 sm:h-2 w-16 sm:w-24 rounded-b-lg bg-[#0D1017] shadow-[inset_0_1px_2px_rgba(0,0,0,0.65)] group-hover:bg-[#161B27] transition-colors"
                />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
