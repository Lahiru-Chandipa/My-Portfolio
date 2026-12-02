import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Globe, Info, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { OptimizedImage } from './OptimizedImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-card shadow-2xl"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-card/95 px-6 py-4 backdrop-blur-md">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-sky-400">
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="text-xl font-bold text-slate-100"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              <div className="overflow-hidden rounded-xl border border-slate-800">
                <OptimizedImage src={project.image} alt={project.imageAlt} />
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                    Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
                    {project.overview}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                    Key Design &amp; Architecture Focus
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {project.architectureFocus.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-400"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                    Technology Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-800 bg-panel px-3 py-1 font-mono text-xs text-slate-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-panel p-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>GitHub Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-700 px-3 py-1.5 text-xs text-slate-500">
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub URL Placeholder</span>
                      </span>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-card px-3.5 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-slate-700"
                      >
                        <Globe className="h-4 w-4" aria-hidden="true" />
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-700 px-3 py-1.5 text-xs text-slate-500">
                        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo Placeholder</span>
                      </span>
                    )}
                  </div>

                  {!project.githubUrl && !project.liveUrl && (
                    <p className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{project.stageNote}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
