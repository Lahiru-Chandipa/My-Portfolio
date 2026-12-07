import { motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Code2, Palette, Server, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SectionShell } from '../components/SectionShell';
import { personalInfo, type AboutPillarId } from '../data/personalInfo';
import { useFinePointer } from '../hooks/useFinePointer';
import {
  VIEWPORT_ONCE,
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
  const finePointer = useFinePointer();

  return (
    <SectionShell id="about">
      <SectionHeading title="About Me" />

      <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          {...scrollRevealProps(prefersReducedMotion)}
          className="text-center lg:col-span-6 lg:text-left"
        >
          <h3 className="text-xl font-bold tracking-tight text-frost sm:text-2xl">
            Full-Stack Developer &amp; AI/ML Engineer
          </h3>
          <div className="mx-auto mt-5 max-w-prose space-y-5 text-sm leading-[1.75] text-ice sm:text-base lg:mx-0">
            {personalInfo.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:gap-6 lg:col-span-6"
        >
          {personalInfo.aboutPillars.map(({ id, title, subtitle }) => {
            const Icon = PILLAR_ICONS[id];
            return (
              <motion.div
                key={id}
                variants={prefersReducedMotion ? undefined : staggerItemVariants}
                {...cardHoverProps(prefersReducedMotion, -4, finePointer)}
                className="group flex flex-col items-center justify-center rounded-2xl border border-cobalt/40 bg-card p-5 sm:p-6 lg:p-7 text-center transition-[border-color,background-color,box-shadow] duration-300 ease-out hover:border-azure/70 hover:bg-[#0C2652] hover:shadow-lg hover:shadow-cobalt/20"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-azure/30 bg-cobalt/35 text-azure transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-105 [@media(hover:hover)]:group-hover:-rotate-3">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h4 className="mt-4 text-lg font-bold text-frost">{title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-ice sm:text-sm">{subtitle}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </SectionShell>
  );
}
