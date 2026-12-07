import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, Globe } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import type { ProjectItem } from '../data/projects';
import { useFinePointer } from '../hooks/useFinePointer';
import { DURATION, cardHoverProps, scrollRevealProps } from '../utils/motion';
import { OptimizedImage } from './OptimizedImage';

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
}

const GITHUB_PROFILE_FALLBACK =
  personalInfo.socials.find(({ id }) => id === 'github')?.url ??
  'https://github.com/Lahiru-Chandipa';

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const viewProjectHref = project.githubUrl || GITHUB_PROFILE_FALLBACK;

  return (
    <motion.article
      {...scrollRevealProps(prefersReducedMotion, {
        delay: index * DURATION.stagger,
        duration: DURATION.card,
      })}
      {...cardHoverProps(prefersReducedMotion, -5, finePointer)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cobalt/40 bg-card transition-[border-color,box-shadow] duration-300 ease-out hover:border-azure/75 hover:shadow-xl hover:shadow-cobalt/25"
    >
      <div className="relative overflow-hidden border-b border-cobalt/35">
        <OptimizedImage
          src={project.image}
          alt={project.imageAlt}
          className="transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/80 via-canvas/15 to-transparent opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100" />
        <span className="absolute left-4 top-4 rounded-full border border-cobalt/50 bg-canvas/90 px-3.5 py-1 font-mono text-xs font-medium text-frost backdrop-blur-md">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 lg:p-7">
        <div>
          <h3 className="text-lg font-semibold text-frost sm:text-xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-[1.7] text-ice">
            {project.shortDescription}
          </p>

          <ul
            className="mt-5 flex flex-wrap gap-2"
            aria-label={`${project.title} technology stack`}
          >
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-cobalt/45 bg-surface px-2.5 py-1 font-mono text-xs text-ice transition-colors duration-250 group-hover:border-azure/50"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-cobalt/35 pt-4">
          <div>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live demo`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cobalt/50 bg-surface px-3.5 py-2 text-xs font-medium text-frost transition-[background-color,border-color,color,transform] duration-200 hover:border-azure hover:bg-azure hover:text-canvas active:scale-[0.97] sm:text-sm"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          <a
            href={viewProjectHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="group/link inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold text-azure transition-[background-color,color,transform] duration-200 hover:bg-cobalt/35 hover:text-frost active:scale-[0.97] sm:text-sm"
          >
            <Github
              className="h-4 w-4 transition-transform duration-200 [@media(hover:hover)]:group-hover/link:scale-110"
              aria-hidden="true"
            />
            <span>View Project</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 [@media(hover:hover)]:group-hover/link:-translate-y-0.5 [@media(hover:hover)]:group-hover/link:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
