import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SectionShell } from '../components/SectionShell';
import { educationHistory } from '../data/education';
import { scrollRevealProps } from '../utils/motion';

export function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionShell id="education" surface="tinted">
      <SectionHeading
        title="Academic Qualifications"
        description="My educational background and qualifications."
      />

      <div className="relative mx-auto max-w-4xl">
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-4 top-5 w-px bg-slate-600/80 sm:left-5"
        />

        <ol className="space-y-6">
          {educationHistory.map((item, index) => (
            <motion.li
              key={item.id}
              {...scrollRevealProps(prefersReducedMotion, {
                delay: index * 0.05,
                x: -12,
                y: 0,
                margin: '-50px',
              })}
              className="relative pl-12 sm:pl-16"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-500 bg-card text-sky-400 shadow-sm sm:left-0.5"
              >
                <GraduationCap className="h-4 w-4" />
              </span>

              <div className="rounded-2xl border border-slate-600/60 bg-card p-5 transition-colors hover:border-slate-500 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <span className="rounded-md border border-slate-600/80 bg-panel px-3 py-1 font-mono text-xs font-medium text-slate-200">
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
                <p className="mt-1 text-sm font-medium text-slate-200 sm:text-base">
                  {item.program}
                </p>
                {item.focus && (
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                    Specialization: <span className="text-slate-100">{item.focus}</span>
                  </p>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </SectionShell>
  );
}

