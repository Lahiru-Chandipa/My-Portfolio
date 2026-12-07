import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SectionShell } from '../components/SectionShell';
import { educationHistory } from '../data/education';
import { useFinePointer } from '../hooks/useFinePointer';
import {
  DURATION,
  EASE_OUT_CUBIC,
  VIEWPORT_ONCE,
  cardHoverProps,
  scrollRevealProps,
} from '../utils/motion';

const PILL_BADGE_CLASS =
  'inline-flex items-center rounded-full border border-azure/45 bg-gradient-to-r from-cobalt/45 via-azure/25 to-cobalt/45 px-4 py-1 font-mono text-xs font-semibold tracking-wider text-frost shadow-sm shadow-cobalt/25';

export function Education() {
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 80%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <SectionShell id="education">
      <SectionHeading
        title="Academic Qualifications"
        description="My educational background and qualifications."
      />

      <div ref={timelineRef} className="relative mx-auto max-w-4xl">
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-4 top-5 w-0.5 bg-cobalt/25 sm:left-5"
        />

        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { scaleY: lineScaleY }}
          className="absolute bottom-4 left-4 top-5 w-0.5 origin-top bg-gradient-to-b from-azure via-cobalt to-ice sm:left-5"
        />

        <ol className="space-y-5 md:space-y-6 lg:space-y-7">
          {educationHistory.map((item, index) => (
            <motion.li
              key={item.id}
              {...scrollRevealProps(prefersReducedMotion, {
                delay: index * DURATION.stagger,
                x: -14,
                y: 8,
              })}
              className="relative pl-12 sm:pl-16"
            >
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scale: 0.75, opacity: 0 }}
                whileInView={prefersReducedMotion ? undefined : { scale: 1, opacity: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.4,
                  delay: index * DURATION.stagger,
                  ease: EASE_OUT_CUBIC,
                }}
                className="absolute left-4 top-6 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-azure/60 bg-canvas text-azure shadow-sm shadow-cobalt/30 sm:left-5"
              >
                <GraduationCap className="h-4 w-4" />
              </motion.span>

              <motion.div
                {...cardHoverProps(prefersReducedMotion, -4, finePointer)}
                className="rounded-2xl border border-cobalt/40 bg-card p-5 sm:p-6 lg:p-7 transition-[border-color,background-color,box-shadow] duration-300 ease-out hover:border-azure/70 hover:bg-[#0C2652] hover:shadow-lg hover:shadow-cobalt/20"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={PILL_BADGE_CLASS}>{item.level}</span>
                  <span className={PILL_BADGE_CLASS}>{item.period}</span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-frost sm:text-xl">
                  {item.institution}
                </h3>
                <p className="mt-1.5 text-sm font-medium leading-[1.65] text-ice sm:text-base">
                  {item.program}
                </p>
                {item.focus && (
                  <p className="mt-2 text-xs leading-[1.65] text-ice sm:text-sm">
                    Specialization: <span className="font-medium text-frost">{item.focus}</span>
                  </p>
                )}
              </motion.div>
            </motion.li>
          ))}
        </ol>
      </div>
    </SectionShell>
  );
}
