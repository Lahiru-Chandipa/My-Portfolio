import type { MotionProps, Variants } from 'framer-motion';

export const EASE_OUT_CUBIC = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = { once: true, amount: 0.16 } as const;

export const DURATION = {
  button: 0.2,
  hover: 0.28,
  card: 0.6,
  reveal: 0.65,
  hero: 0.7,
  stagger: 0.09,
} as const;

interface RevealOptions {
  delay?: number;
  x?: number;
  y?: number;
  duration?: number;
}

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION.reveal, ease: EASE_OUT_CUBIC },
  },
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.reveal, ease: EASE_OUT_CUBIC },
  },
};

export const fadeDownVariants: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.26, ease: EASE_OUT_CUBIC },
  },
};

export const cardEntranceVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.card, ease: EASE_OUT_CUBIC },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: DURATION.stagger,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT_CUBIC },
  },
};

/** Viewport scroll-reveal props (16% visibility threshold, animate once), disabled under reduced motion. */
export function scrollRevealProps(
  reducedMotion: boolean | null,
  { delay = 0, x = 0, y = 20, duration = DURATION.reveal }: RevealOptions = {}
): MotionProps {
  if (reducedMotion) return {};
  return {
    initial: { opacity: 0, x, y },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: VIEWPORT_ONCE,
    transition: { duration, delay, ease: EASE_OUT_CUBIC },
  };
}

/** Immediate mount entrance props for hero elements, disabled under reduced motion. */
export function entranceProps(
  reducedMotion: boolean | null,
  delay = 0,
  duration: number = DURATION.card,
  y = 18
): MotionProps {
  if (reducedMotion) return {};
  return {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration, delay, ease: EASE_OUT_CUBIC },
  };
}

/** Subtle hover elevation + press feedback for desktop cards; disabled on touch or reduced motion. */
export function cardHoverProps(
  reducedMotion: boolean | null,
  y = -5,
  enableHover = true
): MotionProps {
  if (reducedMotion || !enableHover) return {};
  return {
    whileHover: { y },
    transition: { duration: DURATION.hover, ease: EASE_OUT_CUBIC },
  };
}

/** Tactile hover/press micro-interaction props for interactive controls. */
export function buttonInteractionProps(
  reducedMotion: boolean | null,
  enableHover = true
): MotionProps {
  if (reducedMotion) return {};
  return {
    ...(enableHover ? { whileHover: { y: -2, scale: 1.04 } } : {}),
    whileTap: { scale: 0.95 },
    transition: { duration: DURATION.button, ease: EASE_OUT_CUBIC },
  };
}
