/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowUp, ArrowUpRight, FileText, Github } from 'lucide-react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ClosingCtaSection } from './components/ClosingCtaSection';
import { ContactRouterModal } from './components/ContactRouterModal';
import { DomainDoors, type DoorId } from './components/DomainDoors';
import { MacBookShowcase } from './components/MacBookShowcase';
import { Navbar } from './components/Navbar';
import { PullCordSwitch } from './components/PullCordSwitch';
import { SkillsToolsSection } from './components/SkillsToolsSection';
import { SpatialBackdrop } from './components/SpatialBackdrop';
import { TelemetryCard3D } from './components/TelemetryCard3D';
import { PROFILE } from './data/portfolioData';

const PROOF_METRICS = [
  {
    value: '02',
    label: 'Dual-Degree AI & DS Track',
    detail: 'SRM B.Tech AI & DS (2028) · IIT Madras BS Data Science',
  },
  {
    value: '04',
    label: 'Hackathon Podium Finishes',
    detail: '2nd Prize (×3) & 3rd Prize (×1) across TN & SRM',
  },
  {
    value: '02',
    label: 'Flagship Cyber & FinSec Systems',
    detail: 'MailSentry AI (SIH) & ScamTrace AI (ORIGINS 2026)',
  },
  {
    value: '05+',
    label: 'Verified Cloud & Dev Credentials',
    detail: 'Microsoft Azure, GitHub, Bank of America Simulation',
  },
];

const CYCLING_ROLES = [
  'AI & Data Science Builder',
  'ML & NLP Developer',
  'FinTech & Cyber Security Prototyper',
  'Hackathon & Research Builder',
];

gsap.registerPlugin(ScrollTrigger);

function getChennaiTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'IST';
  }
}

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [activeDoor, setActiveDoor] = useState<DoorId | null>('door-01');
  const [activeStudyId, setActiveStudyId] = useState<string | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [footerImgError, setFooterImgError] = useState(false);
  const [footerColorTap, setFooterColorTap] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [istTime, setIstTime] = useState(getChennaiTime);
  const appRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const timer = setInterval(() => {
      setIstTime(getChennaiTime());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % CYCLING_ROLES.length);
    }, 3200);
    return () => clearInterval(roleTimer);
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.proof-card', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.proof-strip',
          start: 'top 88%',
          once: true,
        },
      });
    }, appRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setShowBackToTop(rect.bottom <= 72);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyTheme = () => {
      document.documentElement.classList.toggle('dark', nextTheme === 'dark');
      try {
        window.localStorage.setItem('portfolio-theme', nextTheme);
      } catch {
        // ignore storage errors
      }
      setTheme(nextTheme);
    };

    const docWithTransition = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (
      !prefersReducedMotion &&
      typeof docWithTransition.startViewTransition === 'function'
    ) {
      try {
        docWithTransition.startViewTransition(() => {
          flushSync(() => {
            applyTheme();
          });
        });
        return;
      } catch {
        // Fallback cleanly to color-property transition
      }
    }

    if (!prefersReducedMotion) {
      document.documentElement.classList.add('theme-transitioning');
      window.setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 420);
    }
    applyTheme();
  };

  const handleJumpToDoor = (doorId: DoorId) => {
    setActiveStudyId(null);
    setActiveDoor(doorId);
    document.getElementById('doors')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div
      ref={appRef}
      className="relative min-h-screen overflow-x-clip bg-[#F6F5F1] text-[#111111] dark:bg-[#07090E] dark:text-slate-100 transition-colors duration-300"
    >
      {/* Hardware-Accelerated 3D Fly-Over Spatial Backdrop */}
      <SpatialBackdrop />

      {/* Hanging Pull-Cord Theme Switch */}
      <PullCordSwitch theme={theme} onToggleTheme={handleToggleTheme} />

      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <main className="relative z-10">
        {/* ================= HERO & 360° 3D STUDIO CARD ================= */}
        <section
          ref={heroRef}
          id="home"
          className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-24 [perspective:1800px]"
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Crisp Editorial Intro */}
            <div className="lg:col-span-7 space-y-6">
              <div className="hero-reveal flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-600 dark:text-slate-300">
                <span className="font-semibold text-[#111111] dark:text-white">
                  Chennai, India
                </span>
                <span aria-hidden="true" className="text-zinc-400 dark:text-slate-500">·</span>
                <span className="tabular-nums text-cyan-700 dark:text-cyan-300">{istTime} IST</span>
                <span aria-hidden="true" className="text-zinc-400 dark:text-slate-500">·</span>
                <span>Open for AI &amp; FinSec Internships</span>
              </div>

              <h1 className="hero-reveal font-display text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-tight leading-[1.06] text-[#111111] dark:text-white text-balance">
                AI &amp; data engineering for{' '}
                <span className="font-serif italic font-semibold text-zinc-700 dark:text-cyan-200">
                  security
                </span>
                , risk &amp; scale.
              </h1>

              <p className="hero-reveal max-w-xl text-base sm:text-lg leading-relaxed text-zinc-700 dark:text-slate-300">
                {PROFILE.subheadline}
              </p>

              {/* Cycling Role Switcher */}
              <div className="hero-reveal flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-mono text-zinc-600 dark:text-slate-300">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shadow-[0_0_8px_#34D399]"
                  aria-hidden="true"
                />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={CYCLING_ROLES[roleIndex]}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.22 }}
                    className="font-semibold text-[#111111] dark:text-white"
                  >
                    {CYCLING_ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
                <button
                  type="button"
                  onClick={() => setRoleIndex((prev) => (prev + 1) % CYCLING_ROLES.length)}
                  className="text-[11px] text-zinc-500 hover:text-[#111111] dark:text-slate-400 dark:hover:text-cyan-200 transition-colors cursor-pointer"
                  aria-label="Next role focus"
                >
                  · switch
                </button>
              </div>

              {/* CTA Row */}
              <div className="hero-reveal flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(17,17,17,0.16)] hover:bg-zinc-800 dark:bg-white dark:text-[#07090E] dark:shadow-[0_10px_28px_rgba(255,255,255,0.14)] dark:hover:bg-slate-200 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white"
                >
                  <span>Launch Contact Router</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#doors"
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-3 text-sm font-semibold text-[#111111] hover:border-black/40 hover:bg-zinc-50 dark:border-white/15 dark:bg-[#0D1119] dark:text-white dark:hover:border-white/40 dark:hover:bg-[#141A27] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white"
                >
                  <span>Explore Doors</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-xs sm:text-sm font-mono text-zinc-700 hover:text-[#111111] dark:text-slate-300 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>

            {/* Right Column: 360° 3D Gallery Card */}
            <div className="hero-reveal lg:col-span-5">
              <TelemetryCard3D />
            </div>
          </div>

          {/* Hairline Typographic Proof Ledger */}
          <div className="proof-strip mt-16 grid grid-cols-1 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {PROOF_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="proof-card py-6 sm:px-5 first:pl-0 last:pr-0"
              >
                <div className="font-mono text-2xl font-bold tabular-nums text-[#111111] dark:text-cyan-300">
                  {metric.value}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#111111] dark:text-white">
                  {metric.label}
                </div>
                <div className="mt-1 text-xs text-zinc-600 dark:text-slate-300 leading-relaxed">
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= HARDWARE-ACCELERATED MACBOOK SHOWCASE ================= */}
        <MacBookShowcase onOpenCaseStudy={setActiveStudyId} />

        {/* ================= 3D SWINGING DOOR GALLERY WALL ================= */}
        <DomainDoors
          activeDoor={activeDoor}
          onChangeDoor={setActiveDoor}
          onOpenCaseStudy={setActiveStudyId}
        />

        {/* ================= CATEGORIZED SKILLS & TOOLS ================= */}
        <SkillsToolsSection />

        {/* ================= CLOSING CALL-TO-ACTION ================= */}
        <ClosingCtaSection onOpenContact={() => setIsContactOpen(true)} />
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="relative z-10 border-t border-black/10 bg-white dark:border-white/10 dark:bg-[#05070B]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setFooterColorTap((prev) => !prev)}
              aria-label="Toggle portrait color preview"
              className="group h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-black/15 bg-[#141414] dark:border-white/20 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white"
            >
              {!footerImgError ? (
                <img
                  src={PROFILE.avatarPath}
                  alt="Vijay B"
                  referrerPolicy="no-referrer"
                  onError={() => setFooterImgError(true)}
                  className={`h-full w-full object-cover object-bottom origin-[60%_56%] transition-[filter,scale] duration-[350ms] ease-out ${
                    footerColorTap
                      ? 'scale-[2.32] grayscale-0 contrast-100'
                      : 'scale-[2.25] grayscale contrast-[1.08] group-hover:scale-[2.32] group-hover:grayscale-0 group-hover:contrast-100'
                  }`}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-xs font-bold text-white">
                  VB
                </div>
              )}
            </button>
            <div className="space-y-1">
              <div className="font-display text-base font-semibold text-[#111111] dark:text-white">
                {PROFILE.name} · Chennai, India
              </div>
              <p className="text-xs text-zinc-600 dark:text-slate-400">
                B.Tech AI &amp; Data Science (SRM Group of Institutions, 2028) · BS Data Science (IIT
                Madras)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-zinc-700 hover:text-[#111111] dark:text-slate-300 dark:hover:text-white transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vijay B on GitHub"
              className="inline-flex items-center gap-1.5 font-mono text-zinc-700 hover:text-[#111111] dark:text-slate-300 dark:hover:text-white transition-colors"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setIsContactOpen(true)}
              className="rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-[#07090E] dark:hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Hire / Collaborate
            </button>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        activeStudyId={activeStudyId}
        onClose={() => setActiveStudyId(null)}
        onSelectStudy={setActiveStudyId}
        onJumpToDoor={handleJumpToDoor}
      />

      <ContactRouterModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {/* Floating Back to Top Button (Appears after scrolling past Hero) */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/95 px-4 py-2.5 font-mono text-xs font-semibold text-[#111111] backdrop-blur-md shadow-[0_12px_30px_rgba(0,0,0,0.18)] hover:bg-[#111111] hover:text-white dark:border-white/20 dark:bg-[#0D1119]/95 dark:text-white dark:shadow-[0_12px_30px_rgba(0,0,0,0.55)] dark:hover:bg-white dark:hover:text-[#07090E] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline whitespace-nowrap shrink-0">
              Back to Top
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
