import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/10 bg-[#F6F5F1]/88 dark:border-white/10 dark:bg-[#07090E]/88 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 pl-4 pr-14 sm:pl-6 sm:pr-16 lg:pl-8 lg:pr-20">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#home"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#111111] dark:text-white whitespace-nowrap shrink-0 hover:text-zinc-600 dark:hover:text-slate-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white rounded-sm"
        >
          Vijay B
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-slate-300">
          <a
            href="#home"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#111111] dark:hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#111111] dark:after:bg-white hover:after:w-full after:transition-all"
          >
            Home
          </a>
          <a
            href="#doors"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#111111] dark:hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#111111] dark:after:bg-white hover:after:w-full after:transition-all"
          >
            Doors
          </a>
          <a
            href="#skills"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#111111] dark:hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#111111] dark:after:bg-white hover:after:w-full after:transition-all"
          >
            Skills
          </a>
        </nav>

        {/* Zone 3: Primary action (padded clear of right pull-cord) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            aria-label={`Contact ${PROFILE.name}`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full bg-[#111111] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_6px_20px_rgba(17,17,17,0.16)] hover:bg-zinc-800 dark:bg-white dark:text-[#07090E] dark:shadow-[0_6px_20px_rgba(255,255,255,0.12)] dark:hover:bg-slate-200 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white"
          >
            <span>Hire / Collaborate</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
