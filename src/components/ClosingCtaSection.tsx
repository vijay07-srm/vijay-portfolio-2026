import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface ClosingCtaSectionProps {
  onOpenContact: () => void;
}

export const ClosingCtaSection: React.FC<ClosingCtaSectionProps> = ({
  onOpenContact,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 24, mass: 0.65 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 24, mass: 0.65 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch' || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const scrollToWork = () => {
    const target =
      document.getElementById('showcase') || document.getElementById('doors');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="cta"
      aria-label="Closing call to action"
      className="relative mx-auto max-w-7xl px-4 pt-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 [perspective:1600px]"
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-white p-7 sm:p-11 lg:p-14 shadow-[0_28px_70px_-28px_rgba(17,17,17,0.16)] dark:border-white/12 dark:bg-gradient-to-br dark:from-[#12141B] dark:via-[#0D1017] dark:to-[#171A24] dark:shadow-[0_32px_80px_-26px_rgba(0,0,0,0.85)] will-change-transform"
      >
        {/* Ambient Editorial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-radial from-sky-500/12 via-transparent to-transparent dark:from-cyan-400/12 blur-2xl"
        />

        <div
          className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
          style={prefersReducedMotion ? undefined : { transform: 'translateZ(18px)' }}
        >
          {/* Left Copy Block */}
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold tracking-widest text-zinc-600 dark:text-slate-300">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400 shadow-[0_0_10px_#34D399]"
              />
              <span>AVAILABLE FOR NEW WORK</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.07] text-[#111111] dark:text-white text-balance">
              Need something built?
              <br />
              <span className="font-serif italic font-semibold text-zinc-600 dark:text-cyan-200">
                Let&apos;s make it happen.
              </span>
            </h2>

            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-slate-300">
              I&apos;m available for freelance work, internships, and technical
              builds: AI &amp; ML prototypes, web apps, interfaces, and
              data/security tools. Tell me what you need and I&apos;ll get back to
              you within a day.
            </p>
          </div>

          {/* Right 3D Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <motion.button
              type="button"
              onClick={onOpenContact}
              whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.015 }}
              whileTap={prefersReducedMotion ? undefined : { y: 0, scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#111111] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(17,17,17,0.2)] hover:bg-zinc-800 dark:bg-white dark:text-[#07090E] dark:shadow-[0_14px_32px_rgba(255,255,255,0.16)] dark:hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white"
            >
              <span>Hire me</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>

            <motion.button
              type="button"
              onClick={scrollToWork}
              whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.015 }}
              whileTap={prefersReducedMotion ? undefined : { y: 0, scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#F6F5F1] px-6 py-3.5 text-sm font-semibold text-[#111111] shadow-[0_10px_24px_rgba(17,17,17,0.08)] hover:border-black/40 hover:bg-zinc-200/60 dark:border-white/15 dark:bg-[#171A23] dark:text-white dark:shadow-[0_14px_30px_rgba(0,0,0,0.45)] dark:hover:border-white/35 dark:hover:bg-[#1E222E] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white"
            >
              <span>See my work</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
