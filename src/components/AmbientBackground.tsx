import { motion, useReducedMotion } from 'framer-motion';

export function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-canvas"
    >
      {/* Subtle atmospheric depth without distracting continuous motion */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-40 -top-40 h-[44rem] w-[44rem] bg-[radial-gradient(circle,rgba(21,121,230,0.16)_0%,rgba(21,121,230,0.04)_45%,transparent_70%)]"
      />

      <motion.div
        animate={prefersReducedMotion ? undefined : { opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-40 -right-40 h-[46rem] w-[46rem] bg-[radial-gradient(circle,rgba(91,175,249,0.12)_0%,rgba(91,175,249,0.03)_45%,transparent_70%)]"
      />

      <div className="bg-dot-grid absolute inset-0" />
      <div className="bg-noise absolute inset-0" />
    </div>
  );
}
