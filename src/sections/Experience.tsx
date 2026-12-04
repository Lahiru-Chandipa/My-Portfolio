import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Briefcase,
  ExternalLink,
  Medal,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import {
  experienceCategories,
  experienceEntries,
  type ExperienceCategory,
} from '../data/experience';
import { SectionHeading } from '../components/SectionHeading';

const categoryIconMap: Record<ExperienceCategory, LucideIcon> = {
  'Work Experience': Briefcase,
  'Academic Achievements': Award,
  Certifications: Medal,
  'Technical Competitions': Trophy,
  'Professional Accomplishments': Award,
};

export function Experience() {
  const prefersReducedMotion = useReducedMotion();

  const populatedEntries = useMemo(
    () =>
      experienceEntries.filter(
        (entry) => entry.title.trim().length > 0 && entry.organization.trim().length > 0
      ),
    []
  );

  const availableCategories = useMemo(
    () =>
      experienceCategories.filter((cat) =>
        populatedEntries.some((entry) => entry.category === cat)
      ),
    [populatedEntries]
  );

  const [selectedCategory, setSelectedCategory] = useState<'All' | ExperienceCategory>('All');

  const visibleEntries = useMemo(() => {
    if (selectedCategory === 'All') return populatedEntries;
    return populatedEntries.filter((entry) => entry.category === selectedCategory);
  }, [populatedEntries, selectedCategory]);

  return (
    <section id="experience" className="border-b border-slate-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Achievements"
          title="Milestones, roles & credentials"
          description="Work experience, academic milestones, certifications, and competition records."
        />

        {populatedEntries.length > 0 ? (
          <>
            {availableCategories.length > 1 && (
              <div
                role="tablist"
                aria-label="Filter experience and achievements"
                className="mb-8 flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === 'All'}
                  onClick={() => setSelectedCategory('All')}
                  className={`rounded-md px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    selectedCategory === 'All'
                      ? 'bg-sky-400 text-slate-950 font-semibold'
                      : 'border border-slate-800 bg-card text-slate-300 hover:text-white'
                  }`}
                >
                  All
                </button>
                {availableCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-md px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                      selectedCategory === category
                        ? 'bg-sky-400 text-slate-950 font-semibold'
                        : 'border border-slate-800 bg-card text-slate-300 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}

            <div className="grid gap-5 md:grid-cols-2">
              {visibleEntries.map((entry, index) => {
                const Icon = categoryIconMap[entry.category];
                return (
                  <motion.article
                    key={entry.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="rounded-2xl border border-slate-800/80 bg-card p-6 transition-colors hover:border-slate-700"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/15 text-sky-400">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-mono text-xs text-sky-400">
                            {entry.category}
                          </span>
                          <h3 className="text-lg font-semibold text-slate-100">
                            {entry.title}
                          </h3>
                        </div>
                      </div>
                      {entry.period && (
                        <span className="font-mono text-xs text-slate-400">
                          {entry.period}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-base font-medium text-slate-200">
                      {entry.organization}
                      {entry.location ? ` · ${entry.location}` : ''}
                    </p>

                    {entry.description && (
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                        {entry.description}
                      </p>
                    )}

                    {entry.highlights && entry.highlights.length > 0 && (
                      <ul className="mt-3 space-y-1.5 text-sm text-slate-400">
                        {entry.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                              aria-hidden="true"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {entry.credentialUrl && (
                      <a
                        href={entry.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:underline"
                      >
                        <span>View Credential</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </motion.article>
                );
              })}
            </div>
          </>
        ) : (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-slate-800/80 bg-card p-6 sm:p-8"
          >
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="text-xl font-semibold text-slate-100">
                  Currently focused on academic studies &amp; software projects
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Focused on building scalable full-stack software and AI/ML systems. Roles,
                  certifications, and competition milestones will appear here as they are added.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5">
                {experienceCategories.map((category) => {
                  const Icon = categoryIconMap[category];
                  return (
                    <div
                      key={category}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-panel/70 px-3.5 py-2.5 text-sm text-slate-300"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                      <span className="truncate">{category}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
