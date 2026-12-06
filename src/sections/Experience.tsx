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
import { FilterTabs } from '../components/FilterTabs';
import { SectionHeading } from '../components/SectionHeading';
import { SectionShell } from '../components/SectionShell';
import {
  experienceCategories,
  experienceEntries,
  type ExperienceCategory,
} from '../data/experience';
import { scrollRevealProps } from '../utils/motion';

const CATEGORY_ICONS: Record<ExperienceCategory, LucideIcon> = {
  'Work Experience': Briefcase,
  'Academic Achievements': Award,
  Certifications: Medal,
  'Technical Competitions': Trophy,
  'Professional Accomplishments': Award,
};

type ExperienceFilter = 'All' | ExperienceCategory;

export function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<ExperienceFilter>('All');

  const populatedEntries = useMemo(
    () =>
      experienceEntries.filter(
        ({ title, organization }) => title.trim() && organization.trim()
      ),
    []
  );

  const filterOptions = useMemo<ExperienceFilter[]>(() => {
    const activeCategories = experienceCategories.filter((cat) =>
      populatedEntries.some(({ category }) => category === cat)
    );
    return activeCategories.length > 1 ? ['All', ...activeCategories] : [];
  }, [populatedEntries]);

  const visibleEntries = useMemo(
    () =>
      selectedCategory === 'All'
        ? populatedEntries
        : populatedEntries.filter(({ category }) => category === selectedCategory),
    [populatedEntries, selectedCategory]
  );

  return (
    <SectionShell id="experience">
      <SectionHeading
        title="Experience & Achievements"
        description="Career goals, experience, and milestones."
      />

      {populatedEntries.length > 0 ? (
        <>
          {filterOptions.length > 0 && (
            <FilterTabs
              options={filterOptions}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
              ariaLabel="Filter experience and achievements"
              className="mb-8 justify-center"
            />
          )}

          <div className="grid gap-5 md:grid-cols-2">
            {visibleEntries.map((entry, index) => {
              const Icon = CATEGORY_ICONS[entry.category];
              return (
                <motion.article
                  key={entry.id}
                  {...scrollRevealProps(prefersReducedMotion, {
                    delay: index * 0.05,
                    margin: '-50px',
                  })}
                  className="rounded-2xl border border-slate-700/70 bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-lg hover:shadow-sky-500/5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/15 text-sky-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-sky-400">
                          {entry.category}
                        </span>
                        <h3 className="text-lg font-semibold text-slate-100">{entry.title}</h3>
                      </div>
                    </div>
                    {entry.period && (
                      <span className="font-mono text-xs text-slate-300">
                        {entry.period}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm sm:text-base font-medium text-slate-200">
                    {entry.organization}
                    {entry.location ? ` · ${entry.location}` : ''}
                  </p>

                  {entry.description && (
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {entry.description}
                    </p>
                  )}

                  {entry.highlights?.length ? (
                    <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-slate-300">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {entry.credentialUrl && (
                    <a
                      href={entry.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-400 hover:underline"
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
          {...scrollRevealProps(prefersReducedMotion, { margin: '-50px' })}
          className="rounded-2xl border border-slate-700/70 bg-card p-6 transition-all duration-200 hover:border-sky-400/40 sm:p-8"
        >
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="text-lg sm:text-xl font-semibold text-slate-100">
                Open to internships, full-stack &amp; AI/ML opportunities
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                I am actively looking for internships, job opportunities, and hands-on industry
                experience in full-stack development and AI/ML engineering.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5">
              {experienceCategories.map((category) => {
                const Icon = CATEGORY_ICONS[category];
                return (
                  <div
                    key={category}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-600/70 bg-slate-800/75 px-3.5 py-2.5 text-xs sm:text-sm text-slate-100 transition-all duration-150 hover:-translate-y-0.5 hover:border-sky-400/50"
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
    </SectionShell>
  );
}

