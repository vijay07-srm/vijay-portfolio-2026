import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Database, Layers, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ICONS: Record<SkillCategory['id'], React.ReactNode> = {
  frontend: <Layers className="h-4 w-4" aria-hidden="true" />,
  backend: <Server className="h-4 w-4" aria-hidden="true" />,
  languages: <Code2 className="h-4 w-4" aria-hidden="true" />,
  databases: <Database className="h-4 w-4" aria-hidden="true" />,
  tools: <Wrench className="h-4 w-4" aria-hidden="true" />,
};

export const SkillsToolsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.skills-card', {
        y: 20,
        opacity: 0,
        duration: 0.58,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const totalSkills = SKILL_CATEGORIES.reduce(
    (sum, category) => sum + category.items.length,
    0
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-label="Skills and Tools"
      className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div className="mb-10 flex flex-col gap-4 border-b border-black/10 dark:border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs tracking-widest text-zinc-500 dark:text-cyan-300">
            02 / TECHNICAL ARCHITECTURE · STACK &amp; INFRASTRUCTURE
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111111] dark:text-white text-balance">
            Skills &amp;{' '}
            <span className="font-serif italic font-semibold text-zinc-600 dark:text-cyan-200">
              Tools
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-slate-300 leading-relaxed">
            AI, data, and full-stack engineering across security intelligence,
            FinTech risk systems, and scalable cloud architecture.
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs text-zinc-500 dark:text-slate-400 shrink-0">
          <span className="tabular-nums font-semibold text-[#111111] dark:text-cyan-300">
            0{SKILL_CATEGORIES.length} GROUPS
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{totalSkills} TECHNOLOGIES</span>
        </div>
      </div>

      {/* 6-Column Architectural Grid: Top 3 (col-span-2 each), Bottom 2 (col-span-3 each) */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        {SKILL_CATEGORIES.map((category, idx) => {
          const isBottomWide = idx >= 3;
          return (
            <article
              key={category.id}
              className={`skills-card flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 sm:p-7 shadow-[0_20px_50px_-24px_rgba(17,17,17,0.12)] hover:border-black/25 dark:border-white/10 dark:bg-[#0D1119] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] dark:hover:border-cyan-300/35 transition-colors duration-200 ${
                isBottomWide
                  ? idx === 4
                    ? 'md:col-span-2 lg:col-span-3'
                    : 'lg:col-span-3'
                  : 'lg:col-span-2'
              }`}
            >
              <div>
                {/* Category Header Row */}
                <div className="flex items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-[#F6F5F1] text-[#111111] dark:border-white/15 dark:bg-[#121723] dark:text-cyan-300">
                      {CATEGORY_ICONS[category.id]}
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-widest text-zinc-500 dark:text-slate-400">
                        LAYER {category.index}
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#111111] dark:text-white leading-tight">
                        {category.label}
                      </h3>
                    </div>
                  </div>

                  <span className="font-mono text-xs font-semibold tabular-nums text-zinc-500 dark:text-cyan-300">
                    0{category.items.length}
                  </span>
                </div>

                {/* Focus Subtitle */}
                <p className="mt-3.5 text-xs leading-relaxed text-zinc-600 dark:text-slate-400">
                  {category.focusNote}
                </p>

                {/* Crisp Architectural Technology Grid */}
                <ul
                  aria-label={`${category.label} technologies`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {category.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-xl border border-black/10 bg-[#F6F5F1] px-3 py-1.5 font-mono text-xs font-medium text-[#111111] hover:border-black/30 dark:border-white/10 dark:bg-[#121723] dark:text-slate-100 dark:hover:border-cyan-300/45 transition-colors"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
