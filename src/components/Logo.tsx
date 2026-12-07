import type { SVGProps } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useSvgId } from '../hooks/useSvgId';
import { EASE_OUT_CUBIC } from '../utils/motion';

interface LogoMarkProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  /** Draws the strokes in on mount (used by the preloader). */
  animated?: boolean;
}

const STROKE_PROPS = {
  strokeWidth: 4.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

/** Geometric LC monogram: an L nested inside an open C, finished with a frost accent dot. */
export function LogoMark({ animated = false, ...props }: LogoMarkProps) {
  const id = useSvgId();
  const prefersReducedMotion = useReducedMotion();
  const draw = animated && !prefersReducedMotion;

  const drawProps = (delay: number) =>
    draw
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration: 0.55, delay, ease: EASE_OUT_CUBIC },
        }
      : {};

  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-c`} x1="8" y1="40" x2="40" y2="8" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1579E6" />
          <stop offset="1" stopColor="#5BAFF9" />
        </linearGradient>
        <linearGradient id={`${id}-l`} x1="19" y1="16" x2="29" y2="31" gradientUnits="userSpaceOnUse">
          <stop stopColor="#B9DEFF" />
          <stop offset="1" stopColor="#5BAFF9" />
        </linearGradient>
      </defs>

      <motion.path
        d="M35.3 12.7A16 16 0 1 0 35.3 35.3"
        stroke={`url(#${id}-c)`}
        {...STROKE_PROPS}
        {...drawProps(0)}
      />
      <motion.path
        d="M19 16v15h10"
        stroke={`url(#${id}-l)`}
        {...STROKE_PROPS}
        {...drawProps(0.2)}
      />
      <motion.circle
        cx="40"
        cy="24"
        r="2.6"
        fill="#EAF6FF"
        {...(draw && {
          initial: { scale: 0 },
          animate: { scale: 1 },
          transition: { type: 'spring', stiffness: 420, damping: 16, delay: 0.5 },
        })}
      />
    </svg>
  );
}
