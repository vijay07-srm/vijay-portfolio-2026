import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export const SpatialBackdrop: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);
  const primaryGlowY = useTransform(scrollYProgress, [0, 1], ['-4%', '16%']);
  const secondaryGlowY = useTransform(scrollYProgress, [0, 1], ['8%', '-12%']);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      {/* Far Plane: Parallax Dot Matrix */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: gridY }}
        className="absolute -inset-y-16 inset-x-0 bg-gallery-wall opacity-90 will-change-transform"
      />

      {/* Mid Plane: Upper Spatial Horizon */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: primaryGlowY }}
        className="absolute -top-48 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-radial from-sky-500/[0.06] via-slate-400/[0.03] to-transparent dark:from-cyan-400/[0.07] dark:via-slate-700/[0.04] blur-3xl will-change-transform"
      />

      {/* Deep Plane: Lower Atmospheric Counter-Parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: secondaryGlowY }}
        className="absolute -bottom-56 right-[-10%] h-[520px] w-[760px] rounded-full bg-radial from-amber-500/[0.05] via-slate-300/[0.03] to-transparent dark:from-indigo-400/[0.07] dark:via-slate-800/[0.04] blur-3xl will-change-transform"
      />
    </div>
  );
};
