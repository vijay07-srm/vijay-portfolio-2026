import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import { Moon, Sun } from 'lucide-react';

interface PullCordSwitchProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const PullCordSwitch: React.FC<PullCordSwitchProps> = ({
  theme,
  onToggleTheme,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [showStateToast, setShowStateToast] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPulling, setIsPulling] = useState(false);
  const didDragRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);

  const pullY = useMotionValue(0);
  const cordExtraHeight = useTransform(pullY, [0, 48], [0, 48]);
  const cordScaleY = useTransform(cordExtraHeight, (extra) => 1 + extra / 44);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const triggerThemeSwitch = () => {
    onToggleTheme();
    setShowStateToast(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setShowStateToast(false);
    }, 1800);
  };

  const handleClick = () => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    triggerThemeSwitch();
  };

  return (
    <div
      aria-label="Theme pull-cord switch"
      className="pointer-events-none fixed top-0 right-2.5 sm:right-6 z-50 flex flex-col items-center"
    >
      {/* Top Ceiling Anchor */}
      <div
        aria-hidden="true"
        className="h-1.5 w-3.5 rounded-b-full bg-[#111111]/70 dark:bg-white/60 shadow-sm"
      />

      {/* Swinging & Draggable Cord Assembly */}
      <motion.div
        animate={
          prefersReducedMotion || isPulling
            ? { rotate: 0 }
            : isHovered
            ? { rotate: [0, -5, 4, -2, 0] }
            : { rotate: [0, 1.4, -1.2, 0] }
        }
        transition={
          isHovered
            ? { duration: 0.9, ease: 'easeInOut' }
            : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
        }
        style={{ transformOrigin: 'top center' }}
        className="flex flex-col items-center"
      >
        {/* Dynamic Elastic Rope */}
        <motion.div
          aria-hidden="true"
          style={
            prefersReducedMotion
              ? undefined
              : { scaleY: cordScaleY, transformOrigin: 'top center' }
          }
          className="h-11 sm:h-12 w-[2px] rounded-full bg-gradient-to-b from-[#111111]/60 via-[#111111]/85 to-[#111111] dark:from-white/50 dark:via-cyan-200/80 dark:to-white"
        />

        {/* Interactive Pull Knob */}
        <motion.button
          type="button"
          drag={prefersReducedMotion ? false : 'y'}
          dragConstraints={{ top: 0, bottom: 44 }}
          dragElastic={0.15}
          dragSnapToOrigin
          style={{ y: pullY }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
          whileTap={prefersReducedMotion ? undefined : { y: 14, scale: 0.96 }}
          onPointerEnter={() => setIsHovered(true)}
          onPointerLeave={() => setIsHovered(false)}
          onDragStart={() => {
            didDragRef.current = false;
            setIsPulling(true);
          }}
          onDrag={(_e, info) => {
            if (Math.abs(info.offset.y) > 4) {
              didDragRef.current = true;
            }
          }}
          onDragEnd={(_e, info) => {
            setIsPulling(false);
            if (info.offset.y >= 16) {
              triggerThemeSwitch();
            }
            window.setTimeout(() => {
              didDragRef.current = false;
            }, 60);
          }}
          onClick={handleClick}
          aria-pressed={theme === 'light'}
          aria-label={`Pull or click cord to switch to ${
            theme === 'dark' ? 'light editorial' : 'dark obsidian'
          } theme`}
          title={`Pull or click to switch to ${
            theme === 'dark' ? 'Light Editorial' : 'Dark Obsidian'
          } mode`}
          className="pointer-events-auto relative -mt-0.5 flex h-8 w-8 items-center justify-center rounded-full border border-black/20 bg-white text-[#111111] shadow-[0_8px_20px_rgba(0,0,0,0.22)] dark:border-white/25 dark:bg-[#121723] dark:text-cyan-200 dark:shadow-[0_8px_24px_rgba(0,0,0,0.7)] transition-colors cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          {theme === 'dark' ? (
            <Sun className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Moon className="h-3.5 w-3.5" aria-hidden="true" />
          )}

          {/* Tactile Grip Ring */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 h-1.5 w-2.5 rounded-full bg-black/25 dark:bg-white/30"
          />
        </motion.button>
      </motion.div>

      {/* Brief State Feedback Tag */}
      <AnimatePresence>
        {(showStateToast || isHovered || isPulling) && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.94 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.94 }}
            transition={{ duration: 0.16 }}
            className="mt-1 rounded-md border border-black/15 bg-white/95 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#111111] shadow-md backdrop-blur-sm dark:border-white/15 dark:bg-[#0D1119]/95 dark:text-cyan-200 whitespace-nowrap"
          >
            {isPulling
              ? 'RELEASE TO SWITCH'
              : showStateToast
              ? `${theme === 'dark' ? 'DARK' : 'LIGHT'} THEME`
              : 'PULL CORD'}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
