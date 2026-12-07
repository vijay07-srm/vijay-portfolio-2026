import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GitBranch,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Trophy,
  Users,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  LEADERSHIP_ROLES,
  MAILSENTRY_PAYLOADS,
  PODIUM_RECORDS,
  PROFILE,
  SCAMTRACE_CHAIN,
  type DomainCategoryFilter,
} from '../data/portfolioData';

export type DoorId = 'door-01' | 'door-02' | 'door-03';

interface DoorConfig {
  id: DoorId;
  number: string;
  title: string;
  subtitle: string;
  doorColor: string;
  panelBorder: string;
  interiorBg: string;
  interiorLabel: string;
}

const DOORS: DoorConfig[] = [
  {
    id: 'door-01',
    number: '01',
    title: 'Cyber & FinSec AI',
    subtitle: 'MailSentry AI · ScamTrace AI',
    doorColor: 'bg-[#181B24]',
    panelBorder: 'border-white/10',
    interiorBg: 'bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#0B1120]',
    interiorLabel: 'THREAT LAB OPEN',
  },
  {
    id: 'door-02',
    number: '02',
    title: 'Leadership & Hackathons',
    subtitle: 'BofA Simulation · 4 Podiums · Campus',
    doorColor: 'bg-[#2C211D]',
    panelBorder: 'border-white/10',
    interiorBg: 'bg-gradient-to-br from-[#431407] via-[#9A3412] to-[#1C1917]',
    interiorLabel: 'ARENA ROOM OPEN',
  },
  {
    id: 'door-03',
    number: '03',
    title: 'Experience & Cloud',
    subtitle: 'Roasted Media · 5 Verified Certs',
    doorColor: 'bg-[#17241F]',
    panelBorder: 'border-white/10',
    interiorBg: 'bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#022C22]',
    interiorLabel: 'ARCHIVE ROOM OPEN',
  },
];

const CATEGORY_FILTERS: DomainCategoryFilter[] = [
  'All',
  'AI',
  'Cybersecurity',
  'FinTech',
];

function matchesFilter(
  filter: DomainCategoryFilter,
  tags: Exclude<DomainCategoryFilter, 'All'>[]
): boolean {
  return filter === 'All' || tags.includes(filter);
}

gsap.registerPlugin(ScrollTrigger);

interface DomainDoorsProps {
  activeDoor: DoorId | null;
  onChangeDoor: (doorId: DoorId | null) => void;
  onOpenCaseStudy?: (studyId: string) => void;
}

export const DomainDoors: React.FC<DomainDoorsProps> = ({
  activeDoor,
  onChangeDoor,
  onOpenCaseStudy,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const [hoveredDoor, setHoveredDoor] = useState<DoorId | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<DomainCategoryFilter>('All');
  const [payloadKey, setPayloadKey] = useState<'spoofed' | 'verified'>('spoofed');
  const [activeNodeId, setActiveNodeId] = useState<string>(SCAMTRACE_CHAIN[0].id);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.doors-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollWall = (direction: 'left' | 'right') => {
    if (!wallRef.current) return;
    const offset = direction === 'left' ? -300 : 300;
    wallRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const currentPayload = MAILSENTRY_PAYLOADS[payloadKey];
  const currentNode =
    SCAMTRACE_CHAIN.find((n) => n.id === activeNodeId) || SCAMTRACE_CHAIN[0];

  // Category visibility checks per room card
  const showMailSentry = matchesFilter(categoryFilter, ['AI', 'Cybersecurity']);
  const showScamTrace = matchesFilter(categoryFilter, ['AI', 'Cybersecurity', 'FinTech']);
  const showBofA = matchesFilter(categoryFilter, ['FinTech']);
  const showLeadership = matchesFilter(categoryFilter, ['AI']);
  const showHackathons = matchesFilter(categoryFilter, ['AI', 'Cybersecurity', 'FinTech']);
  const showInternship = matchesFilter(categoryFilter, ['AI']);
  const showCerts = matchesFilter(categoryFilter, ['AI', 'Cybersecurity']);

  const hasVisibleInDoor01 = showMailSentry || showScamTrace;
  const hasVisibleInDoor02 = showBofA || showLeadership || showHackathons;
  const hasVisibleInDoor03 = showInternship || showCerts;

  return (
    <section
      ref={sectionRef}
      id="doors"
      className="relative mx-auto max-w-7xl overflow-x-clip px-4 py-20 sm:px-6 lg:px-8 [perspective:1800px]"
    >
      {/* Signature Header */}
      <div className="doors-reveal mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-xs tracking-widest text-zinc-500 dark:text-cyan-300">
            01 / EXPLORE BY TRACK · INTERACTIVE GALLERY WALL
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] dark:text-white text-balance">
            My work,{' '}
            <span className="font-serif italic font-semibold text-zinc-600 dark:text-cyan-200">
              one door per domain.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-slate-300">
            Filter by discipline or click any door along the wall to swing it open
            and inspect projects, forensics, and credentials inside.
          </p>
        </div>

        {/* Wall Scroll Arrows (helpful on mobile/tablet) */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => scrollWall('left')}
            aria-label="Scroll door wall left"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#111111] shadow-sm dark:border-white/15 dark:bg-[#0D1119] dark:text-white dark:hover:border-white/40 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollWall('right')}
            aria-label="Scroll door wall right"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#111111] shadow-sm dark:border-white/15 dark:bg-[#0D1119] dark:text-white dark:hover:border-white/40 transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* ================= CATEGORY FILTER BAR ABOVE DOORS ================= */}
      <div className="doors-reveal mb-8 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter projects inside domain doors"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-black/10 bg-white/80 p-1.5 shadow-sm dark:border-white/10 dark:bg-[#0D1119]"
        >
          {CATEGORY_FILTERS.map((cat) => {
            const isSelected = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-lg px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#111111] text-white font-semibold shadow-sm dark:bg-white dark:text-[#07090E]'
                    : 'text-zinc-600 hover:text-[#111111] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-zinc-500 dark:text-slate-400">
          Filter active: <strong className="text-[#111111] dark:text-cyan-300">{categoryFilter}</strong>
        </span>
      </div>

      {/* ================= 3D SWINGING DOOR GALLERY WALL ================= */}
      <div
        ref={wallRef}
        role="tablist"
        aria-label="Interactive domain doors"
        className="doors-reveal mb-10 flex gap-7 overflow-x-auto px-3 pt-8 pb-8 snap-x snap-mandatory md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pt-8 md:pb-4"
      >
        {DOORS.map((door) => {
          const isOpen = activeDoor === door.id;
          const isHovered = hoveredDoor === door.id;
          const swingAngle = isOpen ? -86 : isHovered ? -18 : 0;

          return (
            <button
              key={door.id}
              type="button"
              role="tab"
              aria-selected={isOpen}
              onClick={() => onChangeDoor(isOpen ? null : door.id)}
              onMouseEnter={() => setHoveredDoor(door.id)}
              onMouseLeave={() => setHoveredDoor(null)}
              className={`group relative flex-none w-[270px] sm:w-[300px] md:w-auto snap-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-cyan-300 rounded-2xl cursor-pointer transition-[z-index] ${
                isOpen ? 'z-20' : isHovered ? 'z-10' : 'z-0'
              }`}
            >
              {/* Recessed Architectural Door Frame */}
              <div className="perspective-2600 relative h-[340px] w-full rounded-t-[20px] rounded-b-lg border-[6px] border-[#E4E2DC] bg-[#EAE8E1] p-1.5 shadow-[inset_0_8px_20px_rgba(0,0,0,0.12),0_18px_40px_-18px_rgba(17,17,17,0.2)] dark:border-[#222938] dark:bg-[#10141E] dark:shadow-[inset_0_8px_24px_rgba(0,0,0,0.45),0_22px_45px_-18px_rgba(0,0,0,0.75)]">
                {/* Lit Threshold Room Revealed Behind the Swinging Door */}
                <div
                  className={`absolute inset-1.5 flex flex-col justify-between overflow-hidden rounded-t-xl rounded-b-sm p-5 text-white ${door.interiorBg}`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-widest text-white/80">
                    <span>ROOM {door.number}</span>
                    <span>{isOpen ? door.interiorLabel : 'ENTER →'}</span>
                  </div>
                  <div className="space-y-1.5 pl-2">
                    <p className="font-serif italic text-base text-white/85">
                      Inside
                    </p>
                    <p className="font-display text-lg font-bold leading-snug">
                      {door.title}
                    </p>
                    <p className="text-xs text-white/80">{door.subtitle}</p>
                  </div>
                </div>

                {/* Actual 3D Hinged Door Leaf */}
                <motion.div
                  animate={{
                    rotateY: swingAngle,
                    scaleX: isOpen ? 0.82 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 170, damping: 21, mass: 0.9 }}
                  className={`relative z-10 flex h-full w-full origin-left [transform-style:preserve-3d] flex-col justify-between rounded-t-xl rounded-b-sm p-5 text-white shadow-[10px_14px_28px_rgba(0,0,0,0.35)] ${door.doorColor}`}
                >
                  {/* Door Top Plaque */}
                  <div className="flex items-center justify-between">
                    <span className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-white">
                      DOOR {door.number}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isOpen ? 'bg-emerald-400 shadow-[0_0_8px_#34D399]' : 'bg-white/30'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Architectural Recessed Molding Panels */}
                  <div className="my-4 grid flex-1 grid-rows-2 gap-3">
                    <div
                      className={`rounded-md border ${door.panelBorder} bg-white/[0.03] p-3 flex flex-col justify-end`}
                    >
                      <span className="font-display text-lg font-bold leading-tight text-white">
                        {door.title}
                      </span>
                    </div>
                    <div
                      className={`relative rounded-md border ${door.panelBorder} bg-white/[0.02] p-3 flex items-center justify-between`}
                    >
                      <span className="text-xs text-white/70 pr-4">
                        {door.subtitle}
                      </span>
                      {/* Tactile Brushed Brass Door Handle */}
                      <span
                        aria-hidden="true"
                        className="h-7 w-2 shrink-0 rounded-full bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
                      />
                    </div>
                  </div>

                  {/* Door Bottom Kickplate */}
                  <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[11px] text-white/70">
                    <span>{isOpen ? 'CLICK TO CLOSE' : 'CLICK TO OPEN'}</span>
                    <span>→</span>
                  </div>
                </motion.div>
              </div>

              {/* Clean Floor Label (clear of 3D swing flare) */}
              <div className="mt-8 flex items-center justify-between gap-2 px-1">
                <span className="truncate text-sm font-semibold text-[#111111] dark:text-white">
                  {door.number}. {door.title}
                </span>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] transition-colors ${
                    isOpen
                      ? 'bg-[#111111] font-semibold text-white dark:bg-white dark:text-[#07090E]'
                      : 'text-zinc-500 dark:text-slate-400'
                  }`}
                >
                  {isOpen ? 'CLOSE' : 'CLOSED'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Room Header & Close Control */}
      {activeDoor && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-3">
          <div className="flex items-center gap-2.5 font-mono text-xs text-zinc-600 dark:text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
            <span className="font-semibold text-[#111111] dark:text-white">
              {DOORS.find((d) => d.id === activeDoor)?.interiorLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{DOORS.find((d) => d.id === activeDoor)?.title}</span>
          </div>
          <button
            type="button"
            onClick={() => onChangeDoor(null)}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#111111] hover:border-black/40 dark:border-white/15 dark:bg-[#0D1119] dark:text-white dark:hover:border-white/40 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-cyan-300"
          >
            <span>CLOSE ROOM</span>
          </button>
        </div>
      )}

      {/* ================= BEHIND THE DOOR: ROOM CONTENT ================= */}
      <AnimatePresence mode="wait">
        {activeDoor === 'door-01' && (
          <motion.div
            key={`door-01-${categoryFilter}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            {!hasVisibleInDoor01 && (
              <div className="lg:col-span-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#0D1119]">
                <p className="text-sm text-zinc-600 dark:text-slate-300">
                  No cards in Door 01 match the selected filter.
                </p>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('All')}
                  className="rounded-full bg-[#111111] px-4 py-2 font-mono text-xs font-semibold text-white dark:bg-white dark:text-[#07090E] cursor-pointer"
                >
                  Show All Projects
                </button>
              </div>
            )}

            {/* Card 1: MAILSENTRY AI */}
            {showMailSentry && (
              <article
                className={`${
                  showScamTrace ? 'lg:col-span-6' : 'lg:col-span-12'
                } flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(17,17,17,0.12)] dark:border-white/10 dark:bg-[#0D1119] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500 dark:text-slate-400">
                      <span className="font-semibold text-[#111111] dark:text-cyan-300">
                        SIH
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Nov 2026</span>
                      <span aria-hidden="true">·</span>
                      <span>SRM Valliammai Engineering College</span>
                    </div>
                    {onOpenCaseStudy && (
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy('mailsentry-ai')}
                        className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3 py-1 font-mono text-[11px] font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-[#07090E] dark:hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Open Case Study</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#111111] dark:text-white">
                    MAILSENTRY AI
                  </h3>
                  <p className="mt-1 font-serif italic text-lg text-zinc-600 dark:text-cyan-200">
                    Email Threat Detection &amp; Forensic Intelligence
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-slate-300">
                    AI-powered email security system built to detect phishing
                    patterns, spoofed headers, and malicious payloads in real time
                    with automated threat scoring and forensic metadata extraction.
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-500 dark:text-slate-400">
                    <span>Python</span>
                    <span aria-hidden="true">·</span>
                    <span>Machine Learning</span>
                    <span aria-hidden="true">·</span>
                    <span>NLP</span>
                    <span aria-hidden="true">·</span>
                    <span>FastAPI</span>
                    <span aria-hidden="true">·</span>
                    <span>Next.js</span>
                    <span aria-hidden="true">·</span>
                    <span>Cybersecurity</span>
                  </div>

                  <div className="mt-3">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#111111] hover:underline dark:text-cyan-300 dark:hover:text-cyan-200"
                    >
                      <span>GitHub Repos (@vijay07-srm)</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Interactive Widget: Payload Forensic Inspector */}
                <div className="mt-7 rounded-2xl border border-black/10 bg-[#F6F5F1] p-4 sm:p-5 dark:border-white/10 dark:bg-[#121723]">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/10 dark:border-white/10">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#111111] dark:text-white">
                      <Terminal className="h-3.5 w-3.5 dark:text-cyan-300" aria-hidden="true" />
                      <span>Payload Forensic Inspector</span>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500 dark:text-slate-400">
                      INTERACTIVE SAMPLE
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setPayloadKey('spoofed')}
                      className={`rounded-xl border px-3 py-2 text-left font-mono text-xs transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-cyan-300 ${
                        payloadKey === 'spoofed'
                          ? 'border-rose-600 bg-rose-50 text-rose-900 font-semibold dark:border-rose-400/60 dark:bg-rose-500/15 dark:text-rose-200'
                          : 'border-black/10 bg-white text-zinc-700 hover:border-black/30 dark:border-white/10 dark:bg-[#0D1119] dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white'
                      }`}
                    >
                      Test 1: Spoofed Bank Header
                    </button>
                    <button
                      type="button"
                      onClick={() => setPayloadKey('verified')}
                      className={`rounded-xl border px-3 py-2 text-left font-mono text-xs transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-cyan-300 ${
                        payloadKey === 'verified'
                          ? 'border-emerald-700 bg-emerald-50 text-emerald-900 font-semibold dark:border-emerald-400/60 dark:bg-emerald-500/15 dark:text-emerald-200'
                          : 'border-black/10 bg-white text-zinc-700 hover:border-black/30 dark:border-white/10 dark:bg-[#0D1119] dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white'
                      }`}
                    >
                      Test 2: Verified Domain Email
                    </button>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentPayload.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="mt-4 space-y-3"
                    >
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        <div className="rounded-xl border border-black/10 bg-white p-3 dark:border-white/10 dark:bg-[#0D1119]">
                          <div className="font-mono text-[10px] text-zinc-500 dark:text-slate-400">
                            THREAT SCORE
                          </div>
                          <div
                            className={`mt-1 flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums ${
                              currentPayload.isHighRisk
                                ? 'text-rose-600 dark:text-rose-300'
                                : 'text-emerald-700 dark:text-emerald-300'
                            }`}
                          >
                            {currentPayload.isHighRisk ? (
                              <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            ) : (
                              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            )}
                            <span>{currentPayload.threatScore}</span>
                          </div>
                        </div>

                        <div className="rounded-xl border border-black/10 bg-white p-3 dark:border-white/10 dark:bg-[#0D1119]">
                          <div className="font-mono text-[10px] text-zinc-500 dark:text-slate-400">
                            SPF / DKIM CHECK
                          </div>
                          <div
                            className={`mt-1 font-mono text-xs font-semibold ${
                              currentPayload.isHighRisk
                                ? 'text-amber-700 dark:text-amber-300'
                                : 'text-emerald-700 dark:text-emerald-300'
                            }`}
                          >
                            {currentPayload.spfDkim}
                          </div>
                        </div>

                        <div className="rounded-xl border border-black/10 bg-white p-3 dark:border-white/10 dark:bg-[#0D1119]">
                          <div className="font-mono text-[10px] text-zinc-500 dark:text-slate-400">
                            EXTRACTED VECTOR
                          </div>
                          <div className="mt-1 font-mono text-xs font-semibold text-[#111111] dark:text-white">
                            {currentPayload.extractedVector}
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl border border-black/10 bg-[#111111] p-3.5 font-mono text-[11px] leading-relaxed text-zinc-200 dark:border-white/10 dark:bg-[#07090E] dark:text-slate-200 space-y-1">
                        <div className="truncate">
                          <span className="text-zinc-400 dark:text-slate-400">From: </span>
                          {currentPayload.senderHeader}
                        </div>
                        <div className="truncate">
                          <span className="text-zinc-400 dark:text-slate-400">Return-Path: </span>
                          {currentPayload.returnPath}
                        </div>
                        <p className="pt-1 font-sans text-xs text-zinc-300 dark:text-slate-300">
                          {currentPayload.analysisNote}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </article>
            )}

            {/* Card 2: SCAMTRACE AI */}
            {showScamTrace && (
              <article
                className={`${
                  showMailSentry ? 'lg:col-span-6' : 'lg:col-span-12'
                } flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(17,17,17,0.12)] dark:border-white/10 dark:bg-[#0D1119] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500 dark:text-slate-400">
                      <span className="font-semibold text-[#111111] dark:text-cyan-300">
                        CSI-VIT Chennai ORIGINS 2026
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Oct 2026</span>
                      <span aria-hidden="true">·</span>
                      <span>FinSec Track</span>
                    </div>
                    {onOpenCaseStudy && (
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy('scamtrace-ai')}
                        className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3 py-1 font-mono text-[11px] font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-[#07090E] dark:hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Open Case Study</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#111111] dark:text-white">
                    SCAMTRACE AI
                  </h3>
                  <p className="mt-1 font-serif italic text-lg text-zinc-600 dark:text-cyan-200">
                    Scam Detection &amp; Transaction Risk Intelligence
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-slate-300">
                    FinTech security prototype linking suspicious messages, URLs,
                    recipients, and transaction signals to reconstruct scam attack
                    chains and trigger real-time warnings before funds are
                    transferred.
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-500 dark:text-slate-400">
                    <span>Python</span>
                    <span aria-hidden="true">·</span>
                    <span>Machine Learning</span>
                    <span aria-hidden="true">·</span>
                    <span>FinSec</span>
                    <span aria-hidden="true">·</span>
                    <span>Risk Intelligence</span>
                  </div>

                  <div className="mt-3">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#111111] hover:underline dark:text-cyan-300 dark:hover:text-cyan-200"
                    >
                      <span>GitHub Repos (@vijay07-srm)</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Interactive Widget: Attack Chain Graph */}
                <div className="mt-7 rounded-2xl border border-black/10 bg-[#F6F5F1] p-4 sm:p-5 dark:border-white/10 dark:bg-[#121723]">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/10 dark:border-white/10">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#111111] dark:text-white">
                      <GitBranch className="h-3.5 w-3.5 dark:text-cyan-300" aria-hidden="true" />
                      <span>Attack Chain Graph</span>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500 dark:text-slate-400">
                      CLICK NODE TO INSPECT
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-2">
                    {SCAMTRACE_CHAIN.map((node, idx) => {
                      const isSelected = node.id === currentNode.id;
                      return (
                        <React.Fragment key={node.id}>
                          <button
                            type="button"
                            onClick={() => setActiveNodeId(node.id)}
                            className={`flex-1 rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-cyan-300 ${
                              isSelected
                                ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#07090E]'
                                : 'border-black/10 bg-white text-zinc-700 hover:border-black/30 dark:border-white/10 dark:bg-[#0D1119] dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white'
                            }`}
                          >
                            <div
                              className={`font-mono text-[10px] ${
                                isSelected
                                  ? 'text-zinc-300 dark:text-slate-600'
                                  : 'text-zinc-500 dark:text-slate-400'
                              }`}
                            >
                              NODE {node.step}
                            </div>
                            <div className="mt-0.5 text-xs font-semibold leading-snug">
                              {node.shortLabel}
                            </div>
                          </button>
                          {idx < SCAMTRACE_CHAIN.length - 1 && (
                            <ArrowRight
                              className="hidden sm:block h-4 w-4 shrink-0 text-zinc-400 dark:text-slate-500"
                              aria-hidden="true"
                            />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentNode.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="mt-4 rounded-xl border border-black/10 bg-white p-3.5 dark:border-white/10 dark:bg-[#0D1119] space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#111111] dark:text-white">
                          {currentNode.title}
                        </span>
                        <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums">
                          <span className="text-amber-700 dark:text-amber-300 font-semibold">
                            Weight: {currentNode.riskWeight}
                          </span>
                          <span className="text-emerald-700 dark:text-emerald-300 font-semibold">
                            {currentNode.latency}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
                        <div className="rounded-lg bg-[#F6F5F1] p-2.5 border border-black/[0.06] dark:bg-[#121723] dark:border-white/10">
                          <div className="font-mono text-[10px] text-zinc-500 dark:text-slate-400">
                            SIGNAL VECTOR
                          </div>
                          <div className="mt-0.5 text-[#111111] dark:text-slate-100 font-medium">
                            {currentNode.signalType}
                          </div>
                        </div>
                        <div className="rounded-lg bg-[#F6F5F1] p-2.5 border border-black/[0.06] dark:bg-[#121723] dark:border-white/10">
                          <div className="font-mono text-[10px] text-zinc-500 dark:text-slate-400">
                            INTERVENTION
                          </div>
                          <div className="mt-0.5 text-emerald-800 dark:text-emerald-300 font-medium">
                            {currentNode.actionTaken}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 text-xs text-zinc-700 dark:text-slate-300 pt-0.5">
                        <AlertTriangle
                          className="h-3.5 w-3.5 mt-0.5 shrink-0 text-amber-700 dark:text-amber-300"
                          aria-hidden="true"
                        />
                        <span>{currentNode.correlation}</span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </article>
            )}
          </motion.div>
        )}

        {activeDoor === 'door-02' && (
          <motion.div
            key={`door-02-${categoryFilter}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            {!hasVisibleInDoor02 && (
              <div className="lg:col-span-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#0D1119]">
                <p className="text-sm text-zinc-600 dark:text-slate-300">
                  No cards in Door 02 match the selected filter.
                </p>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('All')}
                  className="rounded-full bg-[#111111] px-4 py-2 font-mono text-xs font-semibold text-white dark:bg-white dark:text-[#07090E] cursor-pointer"
                >
                  Show All Projects
                </button>
              </div>
            )}

            {/* Card 1: Global Markets Simulation */}
            {showBofA && (
              <article
                className={`${
                  showLeadership ? 'lg:col-span-5' : 'lg:col-span-12'
                } flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(17,17,17,0.12)] dark:border-white/10 dark:bg-[#0D1119] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-500 dark:text-slate-400">
                    <span className="font-semibold text-[#111111] dark:text-cyan-300">
                      GLOBAL MARKETS SIMULATION
                    </span>
                    <div className="flex items-center gap-2">
                      <span>MARCH 2026</span>
                      {onOpenCaseStudy && (
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy('bofa-global-markets')}
                          className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-[#07090E] dark:hover:bg-slate-200 transition-colors cursor-pointer"
                        >
                          <span>Case Study</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#111111] dark:text-white">
                    Bank of America Global Markets Sales &amp; Trading Analyst Job
                    Simulation
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-slate-300">
                    Completed institutional market workflow modules covering
                    macroeconomic trend analysis, client trade ideation, risk-reward
                    framing across asset classes, and desk communication standards.
                  </p>

                  <div className="mt-5 space-y-2 rounded-2xl border border-black/10 bg-[#F6F5F1] p-4 dark:border-white/10 dark:bg-[#121723]">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#111111] dark:text-white">
                      <Activity className="h-3.5 w-3.5 dark:text-cyan-300" aria-hidden="true" />
                      <span>KEY FOCUS AREAS</span>
                    </div>
                    <p className="text-xs leading-relaxed text-zinc-700 dark:text-slate-300">
                      Quantitative Market Synthesis · Cross-Asset Client Pitching ·
                      Risk &amp; Volatility Assessment
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10">
                  <a
                    href="https://www.theforage.com/completion-certificates/fMCqmt8qR4G85Puue/rKCBL7y5yKgzDGZmR_fMCqmt8qR4G85Puue_6ae3701b7e089b57255ba81e_1794970161631_completion_certificate.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#111111] hover:underline dark:text-cyan-300 dark:hover:text-cyan-200"
                  >
                    <span>Verify Completion Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            )}

            {/* Card 2: Campus & Tech Leadership */}
            {showLeadership && (
              <article
                className={`${
                  showBofA ? 'lg:col-span-7' : 'lg:col-span-12'
                } rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(17,17,17,0.12)] dark:border-white/10 dark:bg-[#0D1119] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-500 dark:text-slate-400">
                  <span className="font-semibold text-[#111111] dark:text-cyan-300">
                    CAMPUS &amp; TECH LEADERSHIP
                  </span>
                  <Users className="h-4 w-4 text-[#111111] dark:text-cyan-300" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#111111] dark:text-white">
                  Student Developer Community &amp; Outreach
                </h3>

                <div className="mt-5 divide-y divide-black/10 dark:divide-white/10">
                  {LEADERSHIP_ROLES.map((item) => (
                    <div key={item.organization} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#111111] dark:text-white">
                          {item.role} — {item.organization}
                        </span>
                        <span className="font-mono text-[11px] text-zinc-500 dark:text-cyan-300">
                          LEADERSHIP
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            )}

            {/* Card 3: National Hackathon Circuit */}
            {showHackathons && (
              <article className="lg:col-span-12 rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(17,17,17,0.12)] dark:border-white/10 dark:bg-[#0D1119] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#111111] dark:text-cyan-300">
                      <Trophy className="h-4 w-4" aria-hidden="true" />
                      <span>NATIONAL HACKATHON CIRCUIT</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#111111] dark:text-white">
                      Active Competitor Across Premier Engineering Campuses
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-700 dark:text-slate-300 max-w-3xl">
                      Actively competed in hackathons and coding challenges across{' '}
                      <span className="font-semibold text-[#111111] dark:text-white">
                        VIT Chennai
                      </span>
                      ,{' '}
                      <span className="font-semibold text-[#111111] dark:text-white">
                        IIT Madras Shaastra
                      </span>
                      , and{' '}
                      <span className="font-semibold text-[#111111] dark:text-white">
                        Chennai Institute of Technology
                      </span>
                      , delivering 4 podium finishes in AI, FinSec, and product
                      ideation.
                    </p>
                  </div>
                  <div className="shrink-0 font-mono text-xs font-semibold tabular-nums text-[#111111] dark:text-emerald-300">
                    04 VERIFIED PODIUMS
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {PODIUM_RECORDS.map((podium) => (
                    <div
                      key={podium.event}
                      className="rounded-2xl border border-black/10 bg-[#F6F5F1] p-4 dark:border-white/10 dark:bg-[#121723]"
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-xs">
                        <span className="font-semibold text-[#111111] dark:text-emerald-300">
                          {podium.prize}
                        </span>
                        <span className="text-zinc-500 dark:text-slate-400 tabular-nums">
                          {podium.year}
                        </span>
                      </div>
                      <div className="mt-2 text-sm font-semibold text-[#111111] dark:text-white">
                        {podium.event}
                      </div>
                      <div className="mt-1 text-xs text-zinc-600 dark:text-slate-300">
                        {podium.institution}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            )}
          </motion.div>
        )}

        {activeDoor === 'door-03' && (
          <motion.div
            key={`door-03-${categoryFilter}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            {!hasVisibleInDoor03 && (
              <div className="lg:col-span-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#0D1119]">
                <p className="text-sm text-zinc-600 dark:text-slate-300">
                  No cards in Door 03 match the selected filter. Switch to{' '}
                  <strong>All</strong> or explore Door 01 / Door 02 for FinTech
                  projects.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onChangeDoor('door-01')}
                    className="rounded-full border border-black/15 bg-[#F6F5F1] px-4 py-2 font-mono text-xs font-semibold text-[#111111] dark:border-white/15 dark:bg-[#121723] dark:text-white cursor-pointer"
                  >
                    Open Door 01
                  </button>
                  <button
                    type="button"
                    onClick={() => setCategoryFilter('All')}
                    className="rounded-full bg-[#111111] px-4 py-2 font-mono text-xs font-semibold text-white dark:bg-white dark:text-[#07090E] cursor-pointer"
                  >
                    Show All
                  </button>
                </div>
              </div>
            )}

            {/* Card 1: Internship Experience */}
            {showInternship && (
              <article
                className={`${
                  showCerts ? 'lg:col-span-5' : 'lg:col-span-12'
                } flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(17,17,17,0.12)] dark:border-white/10 dark:bg-[#0D1119] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-500 dark:text-slate-400">
                    <span className="font-semibold text-[#111111] dark:text-cyan-300">
                      INTERNSHIP EXPERIENCE
                    </span>
                    <div className="flex items-center gap-2">
                      <span>MARCH 2026</span>
                      {onOpenCaseStudy && (
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy('roasted-media-ops')}
                          className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-[#07090E] dark:hover:bg-slate-200 transition-colors cursor-pointer"
                        >
                          <span>Case Study</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111111] text-white dark:bg-white dark:text-[#07090E]">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#111111] dark:text-white">
                        Roasted Media Group
                      </h3>
                      <p className="text-xs font-mono text-zinc-500 dark:text-slate-400">
                        Intern
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm text-zinc-700 dark:text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 mt-0.5 shrink-0 text-[#111111] dark:text-emerald-300"
                        aria-hidden="true"
                      />
                      <span>
                        Cross-functional team collaboration and structured
                        workplace communication across live deliverables.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 mt-0.5 shrink-0 text-[#111111] dark:text-emerald-300"
                        aria-hidden="true"
                      />
                      <span>
                        Industry workflow execution and practical exposure to
                        fast-paced media &amp; digital operations.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 mt-0.5 shrink-0 text-[#111111] dark:text-emerald-300"
                        aria-hidden="true"
                      />
                      <span>
                        Hands-on responsibility ownership and applied problem
                        solving in a professional environment.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 rounded-2xl border border-black/10 bg-[#F6F5F1] p-4 dark:border-white/10 dark:bg-[#121723]">
                  <div className="font-mono text-[11px] font-semibold text-[#111111] dark:text-cyan-300">
                    DUAL-DEGREE ACADEMIC BASELINE
                  </div>
                  <div className="mt-2 space-y-1 text-xs text-zinc-700 dark:text-slate-300">
                    <div className="flex justify-between gap-2">
                      <span>SRM Group of Institutions · B.Tech AI &amp; DS</span>
                      <span className="font-mono text-zinc-500 dark:text-slate-400">
                        2028
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span>IIT Madras · BS Data Science (CGPA 7.48 / 10)</span>
                      <span className="font-mono font-semibold text-[#111111] dark:text-white">
                        JAN 2026
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* Card 2: Verified Certifications Grid */}
            {showCerts && (
              <article
                className={`${
                  showInternship ? 'lg:col-span-7' : 'lg:col-span-12'
                } rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(17,17,17,0.12)] dark:border-white/10 dark:bg-[#0D1119] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-zinc-500 dark:text-slate-400">
                  <span className="font-semibold text-[#111111] dark:text-cyan-300">
                    VERIFIED CERTIFICATIONS
                  </span>
                  <Award className="h-4 w-4 text-[#111111] dark:text-cyan-300" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#111111] dark:text-white">
                  Cloud, AI &amp; Developer Tooling Credentials
                </h3>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="flex flex-col justify-between rounded-2xl border border-black/10 bg-[#F6F5F1] p-4 hover:border-black/25 dark:border-white/10 dark:bg-[#121723] dark:hover:border-white/25 transition-colors"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-zinc-500 dark:text-slate-400">
                          <span>{cert.track}</span>
                          <Lock className="h-3 w-3 text-[#111111] dark:text-cyan-300" aria-hidden="true" />
                        </div>
                        <h4 className="mt-1.5 text-sm font-semibold text-[#111111] dark:text-white leading-snug">
                          {cert.title}
                        </h4>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-600 dark:text-slate-300">
                          <Building2
                            className="h-3 w-3 shrink-0 dark:text-slate-400"
                            aria-hidden="true"
                          />
                          <span>{cert.issuer}</span>
                        </p>
                      </div>
                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#111111] hover:underline dark:text-cyan-300 dark:hover:text-cyan-200"
                        >
                          <span>Verify Credential</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 dark:border-white/10 pt-4">
                  <span className="text-xs text-zinc-600 dark:text-slate-400">
                    Latest builds, code &amp; credential updates
                  </span>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#111111] hover:underline dark:text-cyan-300 dark:hover:text-cyan-200"
                    >
                      <span>GitHub (@vijay07-srm)</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/vijay-b-053747333/recent-activity/all/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#111111] hover:underline dark:text-cyan-300 dark:hover:text-cyan-200"
                    >
                      <span>View LinkedIn Activity</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            )}
          </motion.div>
        )}

        {activeDoor === null && (
          <motion.div
            key="doors-closed"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center justify-between gap-5 rounded-3xl border border-black/10 bg-white p-8 text-center sm:flex-row sm:text-left shadow-[0_20px_50px_-24px_rgba(17,17,17,0.1)] dark:border-white/10 dark:bg-[#0D1119] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]"
          >
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-cyan-300">
                GALLERY WALL CLOSED
              </p>
              <p className="font-display text-lg font-bold text-[#111111] dark:text-white">
                Select any door above or jump directly to a room.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {DOORS.map((door) => (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => onChangeDoor(door.id)}
                  className="rounded-full border border-black/15 bg-[#F6F5F1] px-4 py-2 font-mono text-xs font-semibold text-[#111111] hover:border-black/40 dark:border-white/15 dark:bg-[#121723] dark:text-white dark:hover:border-white/40 transition-colors cursor-pointer"
                >
                  Open Door {door.number}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
