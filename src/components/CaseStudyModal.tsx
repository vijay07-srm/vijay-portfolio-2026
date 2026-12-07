import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  DoorOpen,
  ExternalLink,
  X,
} from 'lucide-react';
import { CASE_STUDIES, type CaseStudyItem } from '../data/portfolioData';

interface CaseStudyModalProps {
  activeStudyId: string | null;
  onClose: () => void;
  onSelectStudy: (studyId: string) => void;
  onJumpToDoor: (doorId: 'door-01' | 'door-02' | 'door-03') => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  activeStudyId,
  onClose,
  onSelectStudy,
  onJumpToDoor,
}) => {
  const currentIndex = CASE_STUDIES.findIndex((s) => s.id === activeStudyId);
  const study: CaseStudyItem | null =
    currentIndex >= 0 ? CASE_STUDIES[currentIndex] : null;

  const prevStudy =
    currentIndex >= 0
      ? CASE_STUDIES[(currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length]
      : null;
  const nextStudy =
    currentIndex >= 0
      ? CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length]
      : null;

  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && nextStudy) {
        onSelectStudy(nextStudy.id);
      } else if (e.key === 'ArrowLeft' && prevStudy) {
        onSelectStudy(prevStudy.id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextStudy, onClose, onSelectStudy, prevStudy, study]);

  return (
    <AnimatePresence>
      {study && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 dark:bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-black/15 bg-white text-[#111111] shadow-[0_32px_90px_rgba(0,0,0,0.35)] dark:border-white/15 dark:bg-[#0D1119] dark:text-white dark:shadow-[0_32px_90px_rgba(0,0,0,0.75)] p-6 sm:p-8"
          >
            {/* Top Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-widest text-zinc-600 dark:text-cyan-300">
                  <span>
                    CASE STUDY {study.indexLabel} / 0{CASE_STUDIES.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{study.trackBadge}</span>
                </div>
                <h2
                  id="case-study-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-white"
                >
                  {study.title}
                </h2>
                <p className="font-serif italic text-lg text-zinc-600 dark:text-cyan-200">
                  {study.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study detail"
                className="rounded-full border border-black/15 bg-[#F6F5F1] p-2 text-zinc-700 hover:bg-black/10 hover:text-[#111111] dark:border-white/15 dark:bg-[#121723] dark:text-slate-300 dark:hover:bg-white/15 dark:hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Progress Dots */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {CASE_STUDIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectStudy(item.id)}
                  aria-label={`Jump to ${item.title}`}
                  className={`h-1.5 rounded-full transition-colors cursor-pointer ${
                    item.id === study.id
                      ? 'bg-[#111111] dark:bg-cyan-300'
                      : 'bg-black/15 hover:bg-black/30 dark:bg-white/15 dark:hover:bg-white/30'
                  }`}
                />
              ))}
            </div>

            {/* Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={study.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.18 }}
                className="mt-6 space-y-6"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-zinc-500 dark:text-slate-400">
                  <span className="font-semibold text-[#111111] dark:text-white">
                    {study.organization}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{study.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.categories.join(' · ')}</span>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-slate-300">
                  {study.overview}
                </p>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {study.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-black/10 bg-[#F6F5F1] p-3.5 dark:border-white/10 dark:bg-[#121723]"
                    >
                      <div className="font-mono text-[10px] tracking-wider text-zinc-500 dark:text-slate-400">
                        {metric.label}
                      </div>
                      <div className="mt-1 font-mono text-xs font-semibold text-[#111111] dark:text-cyan-200 tabular-nums">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Architecture Breakdown */}
                <div className="rounded-2xl border border-black/10 bg-[#F6F5F1] p-4 sm:p-5 dark:border-white/10 dark:bg-[#121723]">
                  <div className="font-mono text-xs font-semibold tracking-wider text-[#111111] dark:text-white">
                    SYSTEM ARCHITECTURE &amp; EXECUTION
                  </div>
                  <ul className="mt-3 space-y-2.5 text-sm text-zinc-700 dark:text-slate-300">
                    {study.architecture.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="h-4 w-4 mt-0.5 shrink-0 text-emerald-700 dark:text-emerald-300"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-zinc-600 dark:text-slate-400">
                  {study.stack.map((tech, idx) => (
                    <React.Fragment key={tech}>
                      <span className="text-[#111111] dark:text-slate-200">{tech}</span>
                      {idx < study.stack.length - 1 && (
                        <span aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Connected Navigation Actions */}
                <div className="flex flex-wrap items-center gap-2.5 border-t border-black/10 dark:border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onJumpToDoor(study.doorId)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-[#F6F5F1] px-3.5 py-2 font-mono text-xs font-semibold text-[#111111] hover:border-black/40 dark:border-white/15 dark:bg-[#121723] dark:text-white dark:hover:border-white/40 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <DoorOpen className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
                    <span>Open Door {study.doorId.replace('door-', '')}</span>
                  </button>

                  <a
                    href={study.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-[#F6F5F1] px-3.5 py-2 font-mono text-xs font-semibold text-[#111111] hover:border-black/40 dark:border-white/15 dark:bg-[#121723] dark:text-cyan-300 dark:hover:border-white/40 transition-colors whitespace-nowrap"
                  >
                    <span>{study.externalLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Chained Previous / Next Footer */}
            <div className="mt-6 flex items-center justify-between gap-3 border-t border-black/10 dark:border-white/10 pt-4">
              <button
                type="button"
                onClick={() => prevStudy && onSelectStudy(prevStudy.id)}
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#F6F5F1] px-4 py-2 font-mono text-xs font-semibold text-[#111111] hover:border-black/40 dark:border-white/15 dark:bg-[#121723] dark:text-white dark:hover:border-white/40 transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous{prevStudy ? `: ${prevStudy.indexLabel}` : ''}</span>
              </button>

              <button
                type="button"
                onClick={() => nextStudy && onSelectStudy(nextStudy.id)}
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2 font-mono text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-[#07090E] dark:hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Next{nextStudy ? `: ${nextStudy.title}` : ''}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
