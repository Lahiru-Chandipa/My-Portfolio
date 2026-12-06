import { motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Code2, Palette, Server, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SectionShell } from '../components/SectionShell';
import { personalInfo, type AboutPillarId } from '../data/personalInfo';
import {
  cardHoverProps,
  scrollRevealProps,
  staggerContainerVariants,
  staggerItemVariants,
} from '../utils/motion';

const PILLAR_ICONS: Record<AboutPillarId, LucideIcon> = {
  fullstack: Code2,
  backend: Server,
  ai: BrainCircuit,
  tooling: Palette,
};

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionShell id="about">
      <SectionHeading title="About Me" />

      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          {...scrollRevealProps(prefersReducedMotion)}
          className="text-center lg:col-span-6 lg:text-left"
        >
          <h3 className="text-xl font-bold tracking-tight text-slate-100 sm:text-2xl">
            Full-Stack Developer &amp; AI/ML Engineer
          </h3>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-200 sm:text-base">
            {personalInfo.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6"
        >
          {personalInfo.aboutPillars.map(({ id, title, subtitle }) => {
            const Icon = PILLAR_ICONS[id];
            return (
              <motion.div
                key={id}
                variants={prefersReducedMotion ? undefined : staggerItemVariants}
                {...cardHoverProps(prefersReducedMotion)}
                className="group flex flex-col items-center justify-center rounded-2xl border border-slate-700/70 bg-card px-6 py-7 text-center transition-colors duration-200 hover:border-sky-400/45 hover:shadow-lg hover:shadow-sky-500/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-400/15 text-sky-400 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h4 className="mt-4 text-lg font-bold text-slate-100">{title}</h4>
                <p className="mt-1 text-xs sm:text-sm text-slate-300">{subtitle}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </SectionShell>
  );
}
