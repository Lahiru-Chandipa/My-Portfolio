import { motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Code2, Palette, Server } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { SectionHeading } from '../components/SectionHeading';

const aboutCards = [
  {
    title: 'Full-Stack',
    subtitle: 'React, TypeScript & Vite',
    icon: Code2,
  },
  {
    title: 'Backend',
    subtitle: 'Node.js, Spring Boot & C#',
    icon: Server,
  },
  {
    title: 'AI & ML',
    subtitle: 'Python, Pandas & Scikit-learn',
    icon: BrainCircuit,
  },
  {
    title: 'UI & Tooling',
    subtitle: 'Tailwind CSS, Figma & Git',
    icon: Palette,
  },
];

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="border-b border-slate-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Profile"
          title="About Me"
          align="center"
        />

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h3 className="text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
              Full-Stack Software Engineer &amp; AI/ML Engineer
            </h3>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {personalInfo.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6"
          >
            {aboutCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex flex-col items-center justify-center rounded-2xl border border-slate-800/80 bg-card px-6 py-7 text-center transition-colors hover:border-slate-700"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-400/15 text-sky-400">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-slate-100">
                    {card.title}
                  </h4>
                  <p className="mt-1 text-sm text-slate-400">
                    {card.subtitle}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
