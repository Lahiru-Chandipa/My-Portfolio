import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { personalInfo } from '../data/personalInfo';
import { EASE_OUT_CUBIC } from '../utils/motion';
import { LogoMark } from './Logo';

interface PreloaderProps {
  visible: boolean;
  onComplete: () => void;
}

export function Preloader({ visible, onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(onComplete, prefersReducedMotion ? 100 : 900);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.38, ease: EASE_OUT_CUBIC }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-canvas px-4"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: EASE_OUT_CUBIC }}
            className="text-center"
          >
            <LogoMark animated className="mx-auto h-16 w-16 sm:h-20 sm:w-20" />
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.25em] text-ice">
              {personalInfo.name}
            </p>
            <div className="mx-auto mt-5 h-0.5 w-40 overflow-hidden rounded-full bg-card">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: prefersReducedMotion ? 0.08 : 0.8, ease: EASE_OUT_CUBIC }}
                className="h-full w-full origin-left bg-gradient-to-r from-cobalt via-azure to-frost"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
