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
import { useFinePointer } from '../hooks/useFinePointer';
import {
  DURATION,
  VIEWPORT_ONCE,
  cardHoverProps,
  scrollRevealProps,
  staggerContainerVariants,
  staggerItemVariants,
} from '../utils/motion';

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
  const finePointer = useFinePointer();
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

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 md:gap-6 lg:gap-7">
            {visibleEntries.map((entry, index) => {
              const Icon = CATEGORY_ICONS[entry.category];
              return (
                <motion.article
                  key={entry.id}
                  {...scrollRevealProps(prefersReducedMotion, { delay: index * DURATION.stagger })}
                  {...cardHoverProps(prefersReducedMotion, -4, finePointer)}
                  className="rounded-2xl border border-cobalt/40 bg-card p-5 sm:p-6 lg:p-7 transition-[border-color,background-color,box-shadow] duration-300 ease-out hover:border-azure/70 hover:bg-[#0C2652] hover:shadow-lg hover:shadow-cobalt/20"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-azure/30 bg-cobalt/35 text-azure">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-azure">
                          {entry.category}
                        </span>
                        <h3 className="text-lg font-semibold text-frost">{entry.title}</h3>
                      </div>
                    </div>
                    {entry.period && (
                      <span className="font-mono text-xs text-ice">
                        {entry.period}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm sm:text-base font-medium text-frost">
                    {entry.organization}
                    {entry.location ? ` · ${entry.location}` : ''}
                  </p>

                  {entry.description && (
                    <p className="mt-3 text-sm leading-[1.7] text-ice">
                      {entry.description}
                    </p>
                  )}

                  {entry.highlights?.length ? (
                    <ul className="mt-3.5 space-y-2 text-xs leading-[1.65] text-ice sm:text-sm">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-azure"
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
                      className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-azure hover:underline"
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
          {...scrollRevealProps(prefersReducedMotion)}
          className="rounded-2xl border border-cobalt/40 bg-card p-5 sm:p-6 lg:p-8 transition-[border-color,box-shadow] duration-300 hover:border-azure/70 hover:shadow-lg hover:shadow-cobalt/20"
        >
          <div className="grid items-center gap-6 md:gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-start gap-3">
                <span className="relative mt-2 flex h-3 w-3 shrink-0" aria-hidden="true">
                  {!prefersReducedMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                  )}
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-success shadow-[0_0_12px_rgba(52,211,153,0.85)]" />
                </span>
                <h3 className="text-lg font-semibold text-frost sm:text-xl">
                  Open to internships, full-stack &amp; AI/ML opportunities
                </h3>
              </div>
              <p className="mt-3 max-w-prose text-sm leading-[1.75] text-ice sm:text-base">
                I am actively looking for internships, job opportunities, and hands-on industry
                experience in full-stack development and AI/ML engineering.
              </p>
            </div>

            <motion.div
              variants={prefersReducedMotion ? undefined : staggerContainerVariants}
              initial={prefersReducedMotion ? false : 'hidden'}
              whileInView={prefersReducedMotion ? undefined : 'visible'}
              viewport={VIEWPORT_ONCE}
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5"
            >
              {experienceCategories.map((category) => {
                const Icon = CATEGORY_ICONS[category];
                return (
                  <motion.div
                    key={category}
                    variants={prefersReducedMotion ? undefined : staggerItemVariants}
                    className="flex items-center gap-2.5 rounded-xl border border-cobalt/45 bg-surface px-4 py-3 text-xs text-frost transition-[border-color,background-color,transform] duration-250 [@media(hover:hover)]:hover:-translate-y-0.5 hover:border-azure hover:bg-cobalt/20 sm:text-sm"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-azure" aria-hidden="true" />
                    <span className="truncate">{category}</span>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      )}
    </SectionShell>
  );
}
