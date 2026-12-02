import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { educationHistory } from '../data/education';
import { SectionHeading } from '../components/SectionHeading';

export function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic background & qualifications"
          description="Structured progression from foundational mathematics and secondary studies through software engineering and Artificial Intelligence."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-px bg-[var(--border-strong)] sm:left-6"
          />

          <ol className="space-y-6">
            {educationHistory.map((item, index) => (
              <motion.li
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Node icon */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--accent-primary)] shadow-sm sm:left-2"
                >
                  <GraduationCap className="h-4 w-4" />
                </span>

                <div className="surface-card rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-primary)]">
                      {item.level}
                    </span>
                    {item.period && (
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {item.period}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                    {item.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {item.program}
                  </p>
                  {item.focus && (
                    <p className="mt-1.5 text-xs text-[var(--text-muted)] sm:text-sm">
                      Specialization: <span className="text-[var(--text-secondary)]">{item.focus}</span>
                    </p>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
