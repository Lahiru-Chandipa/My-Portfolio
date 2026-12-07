import { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useReducedMotion } from 'framer-motion';
import { personalInfo } from '../data/personalInfo';
import { useSvgId } from '../hooks/useSvgId';
import { EASE_OUT_CUBIC } from '../utils/motion';
import { LogoMark } from './Logo';

export type LoaderMode = 'initial' | 'logo';

const LOADER_MODE_KEY = 'portfolio-loader-mode';
const NAME_CHARS = [...personalInfo.name];
const RING_RADIUS = 46;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/** Reads and clears any one-shot logo-click loader mode stored before refresh. */
export function consumeLoaderMode(): LoaderMode {
  try {
    const mode = window.sessionStorage.getItem(LOADER_MODE_KEY);
    if (mode === 'logo') {
      window.sessionStorage.removeItem(LOADER_MODE_KEY);
      return 'logo';
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'initial';
}

/** Refreshes the site back to the front page using the distinct logo-click transition. */
export function refreshHomeFromLogo() {
  try {
    window.sessionStorage.setItem(LOADER_MODE_KEY, 'logo');
  } catch {
    // Ignore storage access restrictions
  }
  window.scrollTo(0, 0);
  window.location.assign(`${window.location.pathname}${window.location.search}`);
}

interface PreloaderProps {
  visible: boolean;
  mode?: LoaderMode;
  onComplete: () => void;
}

export function Preloader({ visible, mode = 'initial', onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const gradId = useSvgId();
  const [progress, setProgress] = useState(prefersReducedMotion ? 100 : 0);

  useEffect(() => {
    if (!visible) return;

    if (prefersReducedMotion) {
      setProgress(100);
      const timer = window.setTimeout(onComplete, 120);
      return () => window.clearTimeout(timer);
    }

    if (mode === 'logo') {
      const timer = window.setTimeout(onComplete, 760);
      return () => window.clearTimeout(timer);
    }

    // 2-second initial loading sequence (1.82s smooth count 0% -> 100% + 0.18s hold = 2.0s)
    let finishTimer: number | null = null;
    const controls = animate(0, 100, {
      duration: 1.82,
      ease: [0.32, 0.72, 0.24, 1],
      onUpdate: (latest) => setProgress(Math.round(latest)),
      onComplete: () => {
        finishTimer = window.setTimeout(onComplete, 180);
      },
    });

    return () => {
      controls.stop();
      if (finishTimer !== null) window.clearTimeout(finishTimer);
    };
  }, [visible, mode, onComplete, prefersReducedMotion]);

  if (mode === 'logo') {
    return (
      <AnimatePresence>
        {visible && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.12 }}
            transition={{ duration: prefersReducedMotion ? 0.14 : 0.45, ease: EASE_OUT_CUBIC }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#030712]"
          >
            {/* Concentric radial sonar shockwave rings radiating outward on logo click */}
            {!prefersReducedMotion &&
              [0, 0.14, 0.28].map((delay, idx) => (
                <motion.span
                  key={idx}
                  initial={{ scale: 0.4, opacity: 0.7 }}
                  animate={{ scale: 3.6, opacity: 0 }}
                  transition={{ duration: 0.78, delay, ease: EASE_OUT_CUBIC }}
                  className="pointer-events-none absolute h-36 w-36 rounded-full border border-azure/65 sm:h-44 sm:w-44"
                />
              ))}

            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="relative flex flex-col items-center"
            >
              <div className="relative flex h-32 w-32 items-center justify-center sm:h-40 sm:w-40">
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(91,175,249,0.34)_0%,rgba(21,121,230,0.1)_55%,transparent_75%)]" />
                <LogoMark animated className="relative z-10 h-24 w-24 sm:h-28 sm:w-28" />
              </div>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.14, ease: EASE_OUT_CUBIC }}
                className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-azure"
              >
                {personalInfo.name}
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  const dashOffset = RING_CIRCUMFERENCE * (1 - progress / 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
          transition={{ duration: prefersReducedMotion ? 0.14 : 0.5, ease: EASE_OUT_CUBIC }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#030712] px-4"
        >
          {/* Soft ambient sapphire halo */}
          <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(21,121,230,0.22)_0%,rgba(91,175,249,0.06)_50%,transparent_72%)]" />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 1.05, y: -8 }}
            transition={{ duration: 0.35, ease: EASE_OUT_CUBIC }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Balanced circular progress ring framing the animated LC LogoMark */}
            <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
              {/* Subtle counter-rotating outer tick ring */}
              <motion.svg
                viewBox="0 0 112 112"
                fill="none"
                animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 h-full w-full"
              >
                <circle
                  cx="56"
                  cy="56"
                  r="53"
                  stroke="rgba(91, 175, 249, 0.2)"
                  strokeWidth="1"
                  strokeDasharray="3 7"
                />
              </motion.svg>

              {/* Live 0% -> 100% progress arc */}
              <svg
                viewBox="0 0 104 104"
                fill="none"
                className="absolute inset-1.5 h-[calc(100%-0.75rem)] w-[calc(100%-0.75rem)] -rotate-90"
              >
                <defs>
                  <linearGradient id={`${gradId}-ring`} x1="0" y1="0" x2="104" y2="104" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#1579E6" />
                    <stop offset="0.6" stopColor="#5BAFF9" />
                    <stop offset="1" stopColor="#EAF6FF" />
                  </linearGradient>
                </defs>
                <circle
                  cx="52"
                  cy="52"
                  r={RING_RADIUS}
                  stroke="rgba(21, 121, 230, 0.2)"
                  strokeWidth="2.2"
                />
                <circle
                  cx="52"
                  cy="52"
                  r={RING_RADIUS}
                  stroke={`url(#${gradId}-ring)`}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={dashOffset}
                />
              </svg>

              <LogoMark animated className="relative z-10 h-10 w-10 sm:h-11 sm:w-11" />
            </div>

            {/* Staggered letter-by-letter name reveal (name only, no profession) */}
            <p className="mt-5 flex text-base font-semibold tracking-[0.2em] uppercase text-frost sm:text-lg">
              {NAME_CHARS.map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 8, filter: 'blur(4px)' }
                  }
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.38,
                    delay: 0.1 + index * 0.032,
                    ease: EASE_OUT_CUBIC,
                  }}
                  className={char === ' ' ? 'w-2 inline-block' : 'inline-block'}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </p>

            {/* Live percentage readout + slim synchronized progress line */}
            <div className="mt-4 flex w-44 flex-col items-center gap-2">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-cobalt/20">
                <div
                  style={{ transform: `scaleX(${progress / 100})` }}
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-cobalt via-azure to-frost"
                />
              </div>
              <span className="font-mono text-xs font-semibold tracking-widest tabular-nums text-azure sm:text-sm">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
