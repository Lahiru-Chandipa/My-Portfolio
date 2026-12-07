import { useEffect } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useFinePointer } from '../hooks/useFinePointer';

const SPRING_CONFIG = { stiffness: 340, damping: 34, mass: 0.3 } as const;

export function CursorSpotlight() {
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const enabled = finePointer && !prefersReducedMotion;

  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const smoothX = useSpring(mouseX, SPRING_CONFIG);
  const smoothY = useSpring(mouseY, SPRING_CONFIG);

  const background = useMotionTemplate`radial-gradient(460px circle at ${smoothX}px ${smoothY}px, rgba(91, 175, 249, 0.14), rgba(21, 121, 230, 0.06) 45%, transparent 75%)`;

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ background }}
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
}
