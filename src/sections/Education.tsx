import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { educationHistory } from '../data/education';
import { SectionHeading } from '../components/SectionHeading';

export function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="border-b border-slate-800/80 bg-panel/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic background & qualifications"
          description="Structured progression from foundational mathematics and secondary studies through software engineering and Artificial Intelligence."
        />

        <div className="relative mx-auto max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-5 w-px bg-slate-700/80 sm:left-5"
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
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-600 bg-card text-sky-400 shadow-sm sm:left-0.5"
                >
                  <GraduationCap className="h-4 w-4" />
                </span>

                <div className="rounded-2xl border border-slate-800/80 bg-card p-5 transition-colors hover:border-slate-700 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <span className="rounded-md border border-slate-700 bg-panel px-3 py-1 font-mono text-xs font-medium text-slate-300">
                      {item.level}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-sky-400 px-3.5 py-1 font-mono text-xs font-bold text-slate-950 shadow-sm">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-lg font-semibold text-slate-100 sm:text-xl">
                    {item.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-300 sm:text-base">
                    {item.program}
                  </p>
                  {item.focus && (
                    <p className="mt-1.5 text-sm text-slate-400">
                      Specialization: <span className="text-slate-200">{item.focus}</span>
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
