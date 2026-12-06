import { useMemo, useState } from 'react';
import { FilterTabs } from '../components/FilterTabs';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { SectionShell } from '../components/SectionShell';
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from '../data/projects';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? projects
        : projects.filter(({ category }) => category === selectedCategory),
    [selectedCategory]
  );

  return (
    <SectionShell id="projects">
      <SectionHeading
        title="Featured Projects"
        description="Full-stack web applications and software systems."
        className="mb-8"
      />

      <FilterTabs
        options={projectCategories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
        ariaLabel="Filter projects by category"
        className="mb-12 justify-center"
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </SectionShell>
  );
}
