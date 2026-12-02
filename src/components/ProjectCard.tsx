import { ArrowUpRight, Eye, Github, Globe } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { OptimizedImage } from './OptimizedImage';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-card transition-colors duration-200 hover:border-slate-700">
      <div className="relative border-b border-slate-800/80">
        <OptimizedImage
          src={project.image}
          alt={project.imageAlt}
          className="transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute left-3.5 top-3.5 rounded-full border border-slate-700/80 bg-canvas/85 px-2.5 py-1 font-mono text-xs font-medium text-slate-100 backdrop-blur-md">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-100 transition-colors group-hover:text-sky-400">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            {project.shortDescription}
          </p>

          <ul
            className="mt-4 flex flex-wrap gap-1.5"
            aria-label={`${project.title} technology stack`}
          >
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-slate-800 bg-panel px-2.5 py-1 font-mono text-xs text-slate-400"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4">
          <div className="flex items-center gap-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code on GitHub`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-panel px-2.5 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Code</span>
              </a>
            ) : (
              <span
                title={project.stageNote}
                className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-800 px-2.5 py-1.5 text-xs text-slate-500"
              >
                <Github className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                <span>Repo TBD</span>
              </span>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live demo`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-panel px-2.5 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-sky-400 transition-colors hover:bg-sky-400/10 cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Project</span>
          </button>
        </div>
      </div>
    </article>
  );
}
