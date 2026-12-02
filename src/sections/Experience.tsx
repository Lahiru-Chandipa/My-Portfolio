import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Briefcase,
  ExternalLink,
  FolderPlus,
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

  // Hide empty or incomplete entries automatically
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
    <section id="experience" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Achievements"
          title="Milestones, roles & credentials"
          description="Structured to showcase industry experience, academic achievements, certifications, and technical competitions as they are added."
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
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    selectedCategory === 'All'
                      ? 'bg-[var(--accent-primary)] text-slate-950 font-semibold'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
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
                    className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      selectedCategory === category
                        ? 'bg-[var(--accent-primary)] text-slate-950 font-semibold'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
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
                    className="surface-card rounded-2xl p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                            {entry.category}
                          </span>
                          <h3 className="text-base font-semibold text-[var(--text-primary)]">
                            {entry.title}
                          </h3>
                        </div>
                      </div>
                      {entry.period && (
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          {entry.period}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm font-medium text-[var(--text-secondary)]">
                      {entry.organization}
                      {entry.location ? ` · ${entry.location}` : ''}
                    </p>

                    {entry.description && (
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {entry.description}
                      </p>
                    )}

                    {entry.highlights && entry.highlights.length > 0 && (
                      <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-muted)]">
                        {entry.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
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
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                      >
                        <span>View Credential</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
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
            className="surface-card rounded-2xl p-6 sm:p-8"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs text-[var(--accent-primary)]">
                  <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Verified Records Ready</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
                  No experience or achievement entries published yet
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  This section is pre-configured to display verified work experience, academic
                  honors, certifications, and technical competitions without placeholder inflation.
                  Add entries in{' '}
                  <code className="rounded bg-[var(--code-bg)] px-1.5 py-0.5 font-mono text-xs text-[var(--text-primary)]">
                    src/data/experience.ts
                  </code>{' '}
                  and empty categories stay automatically hidden.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:w-[380px] lg:grid-cols-2">
                {experienceCategories.map((category) => {
                  const Icon = categoryIconMap[category];
                  return (
                    <div
                      key={category}
                      className="flex items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 px-3 py-2.5 text-xs text-[var(--text-muted)]"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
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
