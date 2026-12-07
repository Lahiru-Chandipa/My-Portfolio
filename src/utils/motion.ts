import type { MotionProps, Variants } from 'framer-motion';

export const EASE_OUT_CUBIC = [0.22, 1, 0.36, 1] as const;

interface RevealOptions {
  delay?: number;
  x?: number;
  y?: number;
  duration?: number;
}

/** Builds viewport scroll-reveal props (16% threshold, animate once) respecting reduced motion. */
export function scrollRevealProps(
  reducedMotion: boolean | null,
  { delay = 0, x = 0, y = 20, duration = 0.65 }: RevealOptions = {}
): MotionProps {
  if (reducedMotion) return {};
  return {
    initial: { opacity: 0, x, y },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: { once: true, amount: 0.16 },
    transition: { duration, delay, ease: EASE_OUT_CUBIC },
  };
}

/** Builds mount entrance props for above-the-fold hero elements. */
export function entranceProps(
  reducedMotion: boolean | null,
  delay = 0,
  duration = 0.6
): MotionProps {
  if (reducedMotion) return {};
  return {
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration, delay, ease: EASE_OUT_CUBIC },
  };
}

/** Subtle elevation hover for cards; disabled under reduced motion. */
export function cardHoverProps(reducedMotion: boolean | null, y = -5): MotionProps {
  if (reducedMotion) return {};
  return {
    whileHover: { y },
    transition: { duration: 0.28, ease: EASE_OUT_CUBIC },
  };
}

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT_CUBIC },
  },
};
