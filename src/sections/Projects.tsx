import { useMemo, useState } from 'react';
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="border-b border-slate-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected software engineering work"
            description="Full-stack web applications, data dashboards, and software systems built to solve practical problems."
            className="mb-0"
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 lg:shrink-0"
          >
            {projectCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-sky-400 text-slate-950 font-semibold'
                      : 'border border-slate-800 bg-card text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
