import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  Award,
  Contrast,
  MoveHorizontal,
  Pause,
  Play,
  RotateCw,
} from 'lucide-react';
import { CORE_STACK, PODIUM_RECORDS, PROFILE } from '../data/portfolioData';

export const TelemetryCard3D: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const prismRef = useRef<HTMLDivElement>(null);

  const [imgError, setImgError] = useState(false);
  const [angle, setAngle] = useState(0);
  const [isAutoOrbit, setIsAutoOrbit] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isNear, setIsNear] = useState(false);
  const [isColorLocked, setIsColorLocked] = useState(false);

  const dragStartX = useRef(0);
  const dragStartAngle = useRef(0);
  const didDrag = useRef(false);
  const angleProxy = useRef({ value: 0 });
  const orbitTweenRef = useRef<gsap.core.Tween | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const springConfig = { stiffness: 240, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothGlareX = useSpring(glareX, { stiffness: 200, damping: 25 });
  const smoothGlareY = useSpring(glareY, { stiffness: 200, damping: 25 });
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 200, damping: 25 });

  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const glareBackground = useMotionTemplate`radial-gradient(380px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.06) 42%, transparent 74%)`;

  const normalizeAngle = (deg: number) => {
    const mod = ((deg % 360) + 360) % 360;
    return Math.round(mod);
  };

  useEffect(() => {
    const handleGlobalPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
      const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
      const distance = Math.hypot(dx, dy);
      const nextNear = distance <= 72;
      setIsNear((prev) => (prev === nextNear ? prev : nextNear));
    };

    window.addEventListener('pointermove', handleGlobalPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleGlobalPointerMove);
  }, []);

  useEffect(() => {
    if (orbitTweenRef.current) {
      orbitTweenRef.current.kill();
      orbitTweenRef.current = null;
    }

    if (!isAutoOrbit) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsAutoOrbit(false);
      return;
    }

    angleProxy.current.value = angle;
    orbitTweenRef.current = gsap.to(angleProxy.current, {
      value: angle + 360,
      duration: 10,
      ease: 'none',
      repeat: -1,
      onUpdate: () => {
        setAngle(angleProxy.current.value);
      },
    });

    return () => {
      if (orbitTweenRef.current) {
        orbitTweenRef.current.kill();
        orbitTweenRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAutoOrbit]);

  const animateToAngle = (targetAngle: number) => {
    setIsAutoOrbit(false);
    gsap.killTweensOf(angleProxy.current);
    angleProxy.current.value = angle;
    gsap.to(angleProxy.current, {
      value: targetAngle,
      duration: 0.75,
      ease: 'power3.out',
      onUpdate: () => {
        setAngle(angleProxy.current.value);
      },
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsAutoOrbit(false);
    gsap.killTweensOf(angleProxy.current);
    setIsDragging(true);
    didDrag.current = false;
    dragStartX.current = e.clientX;
    dragStartAngle.current = angle;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch') {
      setIsHovered(true);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect && e.pointerType !== 'touch') {
      setIsHovered(true);
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      mouseX.set(px - 0.5);
      mouseY.set(py - 0.5);
      glareX.set(px * 100);
      glareY.set(py * 100);
      glareOpacity.set(1);
    }

    if (!isDragging) return;
    const deltaX = e.clientX - dragStartX.current;
    if (Math.abs(deltaX) > 6) {
      didDrag.current = true;
    }
    const nextAngle = dragStartAngle.current + deltaX * 0.65;
    angleProxy.current.value = nextAngle;
    setAngle(nextAngle);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
    glareOpacity.set(0);
  };

  const handleFlipToggle = () => {
    const normalized = normalizeAngle(angle);
    const showingBack = normalized > 90 && normalized < 270;
    const baseTurn = Math.floor(angle / 360) * 360;
    const target = showingBack ? baseTurn : baseTurn + 180;
    animateToAngle(target);
  };

  const handleCardClick = () => {
    if (didDrag.current) {
      didDrag.current = false;
      return;
    }
    handleFlipToggle();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleFlipToggle();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      animateToAngle(angle + 45);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      animateToAngle(angle - 45);
    }
  };

  const displayAngle = normalizeAngle(angle);
  const isShowingBack = displayAngle > 90 && displayAngle < 270;
  const isProximityActive = isNear || isHovered || isColorLocked;

  return (
    <div className="w-full max-w-[400px] mx-auto lg:ml-auto space-y-3.5">
      <div className="perspective-1200 relative w-full">
        {/* Outer tilt & spring lift wrapper */}
        <motion.div
          ref={stageRef}
          onPointerEnter={handlePointerEnter}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          onClick={handleCardClick}
          onKeyDown={handleKeyDown}
          animate={{ y: isProximityActive ? -5 : 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          role="button"
          tabIndex={0}
          aria-pressed={isShowingBack}
          aria-label="360-degree interactive 3D studio card for Vijay B. Hover or move close to reveal telemetry and full color, drag horizontally to rotate 360 degrees, or click to flip."
          style={{
            rotateX: tiltRotateX,
            rotateY: tiltRotateY,
            transformStyle: 'preserve-3d',
          }}
          className={`relative w-full select-none rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* 360° Rotational Card */}
          <div
            ref={prismRef}
            style={{
              transform: `rotateY(${angle}deg)`,
              transformStyle: 'preserve-3d',
            }}
            className="relative w-full aspect-[4/5] min-h-[480px] sm:min-h-[490px] will-change-transform"
          >
            {/* Mid-plane tactile thickness rim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1 rounded-3xl bg-[#1C1C22]"
              style={{ transform: 'translateZ(-3px)' }}
            />

            {/* ================= FRONT FACE (0° — OBSIDIAN PORTRAIT FRAME) ================= */}
            <div
              className={`backface-hidden absolute inset-0 overflow-hidden rounded-3xl border bg-[#0E0E12] transition-[border-color,box-shadow] duration-[350ms] ease-out ${
                isProximityActive
                  ? 'border-white/35 shadow-[0_0_0_1px_rgba(255,255,255,0.18),0_38px_82px_-16px_rgba(11,11,14,0.68)]'
                  : 'border-white/15 shadow-[0_28px_60px_-18px_rgba(11,11,14,0.48)]'
              }`}
              style={{ transform: 'rotateY(0deg) translateZ(2px)', transformStyle: 'preserve-3d' }}
            >
              <div className="absolute inset-0 overflow-hidden rounded-3xl">
                {!imgError ? (
                  <img
                    src={PROFILE.avatarPath}
                    alt="Vijay B portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    draggable={false}
                    className={`h-full w-full object-cover object-bottom origin-[62%_98%] transition-[filter,scale] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isProximityActive
                        ? 'scale-[1.73] grayscale-0 contrast-[1.03] brightness-100'
                        : 'scale-[1.68] grayscale contrast-[1.12] brightness-[0.95]'
                    }`}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#141418] font-display text-5xl font-bold text-white">
                    VB
                  </div>
                )}

                {/* Top Subtle Vignette for Badge Legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0B0B0E]/65 via-[#0B0B0E]/20 to-transparent"
                />

                {/* Deep Obsidian Scrim Behind Bottom Identity & Institution Labels */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#07070A] via-[#0A0B0F]/92 via-45% to-transparent"
                />
              </div>

              {/* Specular Glare */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 rounded-3xl"
                style={{
                  background: glareBackground,
                  opacity: smoothGlareOpacity,
                }}
              />

              {/* Top Header Overlay */}
              <div
                className="absolute inset-x-4 sm:inset-x-5 top-4 sm:top-5 z-20 flex items-center justify-between gap-2"
                style={{ transform: 'translateZ(18px)' }}
              >
                <span className="rounded-full border border-white/20 bg-[#0A0B0F]/85 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                  Vijay B · AI &amp; Data Science
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur-md transition-colors duration-300 ${
                    isProximityActive
                      ? 'border-cyan-300/45 bg-[#0A0B0F]/90 text-white'
                      : 'border-white/20 bg-[#0A0B0F]/85 text-zinc-100'
                  }`}
                >
                  <MoveHorizontal className="h-3 w-3 text-cyan-300" aria-hidden="true" />
                  <span>360°</span>
                </span>
              </div>

              {/* Frosted Glass Proximity Telemetry Badge Reveal */}
              <AnimatePresence>
                {isProximityActive && !isShowingBack && (
                  <motion.div
                    key="telemetry-proximity-pill"
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    className="pointer-events-none absolute right-4 sm:right-5 top-14 z-20 inline-flex items-center gap-1.5 rounded-full border border-cyan-300/35 bg-[#0A0B0F]/85 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-white shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-md"
                    style={{ transform: 'translateZ(22px)' }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]"
                      aria-hidden="true"
                    />
                    <span>TELEMETRY · ACTIVE</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom Identity & Institution Overlay */}
              <div
                className="absolute inset-x-4 sm:inset-x-5 bottom-4 sm:bottom-5 z-20 space-y-2 text-white"
                style={{ transform: 'translateZ(26px)' }}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                      {PROFILE.name}
                    </h2>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-300 ${
                        isProximityActive
                          ? 'border-cyan-300/45 bg-white/20 text-white'
                          : 'border-white/25 bg-[#0A0B0F]/80 text-white'
                      }`}
                    >
                      Flip →
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs font-medium leading-snug text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
                    Artificial Intelligence and Data Science Student • 3rd Year
                  </p>
                </div>

                <div className="border-t border-white/25 pt-2 space-y-0.5 text-[10.5px] sm:text-[11px] leading-snug">
                  <p className="font-semibold text-white">
                    SRM Group of Institutions — AI &amp; DS
                  </p>
                  <p className="font-medium text-slate-200">
                    Indian Institute of Technology Madras — BS in Data Science
                  </p>
                </div>
              </div>
            </div>

            {/* ================= BACK FACE (180° — HIGH-CONTRAST DARK OBSIDIAN CARD) ================= */}
            <div
              className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-white/20 bg-gradient-to-b from-[#13161F] via-[#0E1017] to-[#0A0B10] p-5 sm:p-6 text-white shadow-[0_28px_60px_-18px_rgba(11,11,14,0.55)]"
              style={{ transform: 'rotateY(180deg) translateZ(2px)', transformStyle: 'preserve-3d' }}
            >
              <div
                className="relative z-20 flex items-center justify-between gap-2 border-b border-white/15 pb-3"
                style={{ transform: 'translateZ(16px)' }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Award className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-wider text-white truncate">
                    COMPETITIVE TRACK RECORD
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-200">
                  4 PODIUMS
                </span>
              </div>

              <div
                className="relative z-20 my-2 divide-y divide-white/12"
                style={{ transform: 'translateZ(22px)' }}
              >
                {PODIUM_RECORDS.map((record) => (
                  <div
                    key={record.event}
                    className="flex items-start justify-between gap-3 py-2 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-[13px] font-semibold text-white leading-snug">
                        {record.event}
                      </p>
                      <p className="text-[11px] text-slate-200 leading-snug">
                        {record.institution}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-emerald-400/35 bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums text-emerald-200">
                      {record.prize}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="relative z-20 border-t border-white/15 pt-3 space-y-2.5"
                style={{ transform: 'translateZ(14px)' }}
              >
                <div className="space-y-1.5">
                  <div className="font-mono text-[10.5px] font-semibold tracking-wider text-cyan-200">
                    CORE ENGINEERING STACK
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-[11px] font-mono text-white">
                    {CORE_STACK.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/20 bg-white/10 px-2 py-0.5 font-medium text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/12 pt-2 font-mono text-[11px] text-slate-200">
                  <span>Click card to flip back</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-cyan-200">
                    <RotateCw className="h-3 w-3" aria-hidden="true" />
                    <span>FRONT</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tactile Dark Obsidian 360° Controls */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-[#111116] px-4 py-2.5 text-white shadow-[0_14px_32px_-14px_rgba(11,11,14,0.45)] transition-colors duration-300 ${
          isProximityActive ? 'border-white/25' : 'border-white/10'
        }`}
      >
        <div className="flex items-center gap-3 flex-1 min-w-[140px]">
          <span className="font-mono text-[11px] font-semibold text-zinc-100 tabular-nums w-9 shrink-0">
            {displayAngle}°
          </span>
          <input
            type="range"
            min={0}
            max={360}
            value={displayAngle}
            aria-label="Rotate 3D card 360 degrees"
            onChange={(e) => {
              setIsAutoOrbit(false);
              gsap.killTweensOf(angleProxy.current);
              const val = Number(e.target.value);
              angleProxy.current.value = val;
              setAngle(val);
            }}
            className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-white"
          />
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsAutoOrbit((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
              isAutoOrbit
                ? 'bg-white text-[#111111] font-semibold'
                : 'bg-white/10 text-zinc-200 hover:bg-white/20'
            }`}
          >
            {isAutoOrbit ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>360°</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsColorLocked((prev) => !prev);
              if (isShowingBack) handleFlipToggle();
            }}
            aria-pressed={isColorLocked}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
              isProximityActive
                ? 'bg-white text-[#111111] font-semibold'
                : 'bg-white/10 text-zinc-200 hover:bg-white/20'
            }`}
          >
            <Contrast className="h-3 w-3" aria-hidden="true" />
            <span>{isProximityActive ? 'Color' : 'B&W'}</span>
          </button>

          <button
            type="button"
            onClick={handleFlipToggle}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] text-zinc-200 hover:bg-white/20 transition-colors cursor-pointer"
          >
            <RotateCw className="h-3 w-3" aria-hidden="true" />
            <span>{isShowingBack ? 'Front' : 'Flip'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
