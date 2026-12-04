import { motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { projects } from '../data/projects';
import type { DownloadStatus } from '../hooks/useDownloadCV';
import { Button } from '../components/Button';

interface HeroProps {
  onDownloadCV: () => void;
  cvStatus: DownloadStatus;
}

export function Hero({ onDownloadCV, cvStatus }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-slate-800/70"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-10 top-10 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <motion.p
              {...fadeUp(0)}
              className="text-base font-medium text-slate-400 sm:text-lg"
            >
              Hi, I am
            </motion.p>

            <motion.h1
              {...fadeUp(0.05)}
              className="mt-2 text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.p
              {...fadeUp(0.1)}
              className="mt-3 bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 bg-clip-text text-xl font-bold tracking-tight text-transparent sm:text-2xl lg:text-3xl"
            >
              {personalInfo.title}
            </motion.p>

            <motion.p
              {...fadeUp(0.15)}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {personalInfo.heroSummary}
            </motion.p>

            <motion.div
              {...fadeUp(0.2)}
              className="mt-6 flex items-center gap-3.5"
            >
              {personalInfo.socials.map((social) => {
                const Icon = social.id === 'github' ? Github : Linkedin;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-600 bg-slate-800/70 text-slate-100 transition-colors hover:border-sky-400 hover:bg-sky-400/15 hover:text-sky-400"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                );
              })}

              <a
                href={`mailto:${personalInfo.contact.email}`}
                aria-label="Email"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-600 bg-slate-800/70 text-slate-100 transition-colors hover:border-sky-400 hover:bg-sky-400/15 hover:text-sky-400"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              {...fadeUp(0.25)}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button href="#projects" variant="primary" size="lg">
                View My Projects
              </Button>

              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={onDownloadCV}
                disabled={cvStatus === 'loading'}
              >
                {cvStatus === 'loading' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : cvStatus === 'success' ? (
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Download className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {cvStatus === 'loading'
                    ? 'Preparing...'
                    : cvStatus === 'success'
                      ? 'Downloaded'
                      : 'Download CV'}
                </span>
              </Button>
            </motion.div>

            <motion.div
              {...fadeUp(0.3)}
              className="mt-10 grid max-w-xl grid-cols-1 divide-y divide-slate-800 rounded-xl border border-slate-800/80 bg-card/90 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              <div className="px-6 py-4">
                <div className="text-xl font-bold text-sky-400 sm:text-2xl">
                  Full-Stack
                </div>
                <div className="mt-1 whitespace-nowrap text-sm font-medium text-slate-300">
                  Software Engineer
                </div>
              </div>

              <div className="px-6 py-4">
                <div className="text-xl font-bold text-sky-400 sm:text-2xl">
                  AI &amp; ML
                </div>
                <div className="mt-1 whitespace-nowrap text-sm font-medium text-slate-300">
                  Intelligent Systems
                </div>
              </div>

              <div className="px-6 py-4">
                <div className="text-xl font-bold text-sky-400 sm:text-2xl">
                  {projects.length}
                </div>
                <div className="mt-1 whitespace-nowrap text-sm font-medium text-slate-300">
                  Featured Projects
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Circular Portrait Photo */}
          <motion.div {...fadeUp(0.15)} className="lg:col-span-5">
            <div className="relative mx-auto flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute h-72 w-72 rounded-full bg-sky-400/15 blur-2xl sm:h-96 sm:w-96"
              />
              <div className="relative h-72 w-72 overflow-hidden rounded-full border-2 border-slate-700/80 bg-card shadow-2xl sm:h-96 sm:w-96">
                <img
                  src={personalInfo.profileImage.src}
                  alt={personalInfo.profileImage.alt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
