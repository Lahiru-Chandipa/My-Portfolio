import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FilterTabs } from '../components/FilterTabs';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { SectionShell } from '../components/SectionShell';
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { useFinePointer } from '../hooks/useFinePointer';
import { DURATION, cardHoverProps, scrollRevealProps } from '../utils/motion';

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const { majorProjects, compactProjects } = useMemo(() => {
    const major: ProjectItem[] = [];
    const compact: ProjectItem[] = [];

    for (const project of projects) {
      if (selectedCategory !== 'All' && project.category !== selectedCategory) continue;
      (project.featured ? major : compact).push(project);
    }

    return { majorProjects: major, compactProjects: compact };
  }, [selectedCategory]);

  return (
    <SectionShell id="projects">
      <SectionHeading
        title="Featured Projects"
        description="Full-stack web applications and software systems."
        className="mb-8 md:mb-10"
      />

      <FilterTabs
        options={projectCategories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
        ariaLabel="Filter projects by category"
        className="mb-10 md:mb-12 lg:mb-14 justify-center"
      />

      {majorProjects.length > 0 && (
        <div
          key={`major-${selectedCategory}`}
          className="grid gap-4 sm:gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-7"
        >
          {majorProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      )}

      {compactProjects.length > 0 && (
        <div key={`compact-${selectedCategory}`} className="mt-12 md:mt-14">
          <h3 className="mb-6 text-center font-mono text-xs font-semibold uppercase tracking-widest text-azure">
            Other Projects
          </h3>
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-7">
            {compactProjects.map(({ id, title, techStack }, index) => (
              <motion.article
                key={id}
                {...scrollRevealProps(prefersReducedMotion, {
                  delay: index * DURATION.stagger,
                  duration: DURATION.card,
                })}
                {...cardHoverProps(prefersReducedMotion, -4, finePointer)}
                className="rounded-2xl border border-cobalt/40 bg-card p-5 sm:p-6 lg:p-7 transition-[border-color,background-color,box-shadow] duration-300 ease-out hover:border-azure/75 hover:bg-[#0C2652] hover:shadow-lg hover:shadow-cobalt/20"
              >
                <h4 className="text-base font-semibold text-frost sm:text-lg">
                  {title}
                </h4>

                <ul
                  className="mt-4 flex flex-wrap gap-2"
                  aria-label={`${title} technology stack`}
                >
                  {techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-cobalt/45 bg-surface px-2.5 py-1 font-mono text-xs text-ice"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      )}
    </SectionShell>
  );
}
