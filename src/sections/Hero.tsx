import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  Check,
  Code2,
  Cpu,
  Download,
  Github,
  Layers,
  Linkedin,
  Loader2,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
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
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-slate-800/80 hero-grid"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-full max-w-3xl -translate-x-1/2 rounded-full bg-sky-400/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-card px-3.5 py-1.5 font-mono text-xs font-medium text-slate-400">
                <span className="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
                <span>{personalInfo.title}</span>
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.06)}
              className="mt-6 text-3xl font-extrabold tracking-tight text-slate-100 sm:text-5xl lg:text-5xl lg:leading-tight"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {personalInfo.heroSummary}
            </motion.p>

            <motion.div
              {...fadeUp(0.18)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button href="#projects" variant="primary" size="lg">
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
                    ? 'Preparing CV...'
                    : cvStatus === 'success'
                      ? 'CV Downloaded'
                      : 'Download CV'}
                </span>
              </Button>
            </motion.div>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              {personalInfo.socials.map((social) => {
                const Icon = social.id === 'github' ? Github : Linkedin;
                if (!social.url) {
                  return (
                    <a
                      key={social.id}
                      href="#contact"
                      title={`${social.label} placeholder — update URL in src/data/personalInfo.ts`}
                      className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-800 bg-card/60 px-3.5 py-2 text-xs font-medium text-slate-500 transition-colors hover:border-slate-700 hover:text-slate-100"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{social.label}</span>
                      <span className="font-mono text-xs opacity-75">(Setup)</span>
                    </a>
                  );
                }

                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-card px-3.5 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          <motion.div {...fadeUp(0.15)} className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-card shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-panel px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-500/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-500/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-500/40" />
                </div>
                <span className="font-mono text-xs text-slate-500">
                  system.architecture.ts
                </span>
                <span className="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div className="rounded-xl border border-slate-800 bg-code p-4 font-mono text-xs leading-relaxed">
                  <div className="text-slate-500">// Focus areas &amp; stack</div>
                  <div className="mt-1">
                    <span className="text-sky-400">const</span>{' '}
                    <span className="text-slate-100">profile</span>{' '}
                    <span className="text-slate-500">=</span> {'{'}
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">study:</span>{' '}
                    <span className="text-emerald-400">
                      &apos;AI Specialization @ SLIIT&apos;
                    </span>
                    ,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">engineering:</span>{' '}
                    <span className="text-emerald-400">
                      &apos;Full-Stack Web Apps&apos;
                    </span>
                    ,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">stack:</span>{' '}
                    <span className="text-slate-100">
                      [&apos;React&apos;, &apos;TypeScript&apos;, &apos;Node.js&apos;, &apos;Python&apos;]
                    </span>
                  </div>
                  <div>{'}'};</div>
                </div>

                <div className="grid gap-2.5">
                  <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-panel/70 p-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-400">
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-100">
                        Frontend Interfaces
                      </div>
                      <div className="truncate font-mono text-xs text-slate-500">
                        React · TypeScript · Tailwind CSS
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-panel/70 p-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-400">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-100">
                        APIs &amp; Data Persistence
                      </div>
                      <div className="truncate font-mono text-xs text-slate-500">
                        Node.js · Express · PostgreSQL · MongoDB
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-panel/70 p-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-400">
                      <BrainCircuit className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-slate-100">
                        Artificial Intelligence &amp; ML
                      </div>
                      <div className="truncate font-mono text-xs text-slate-500">
                        Python · Machine Learning Foundations
                      </div>
                    </div>
                    <Cpu className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
