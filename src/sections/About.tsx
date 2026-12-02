import { motion, useReducedMotion } from 'framer-motion';
import { personalInfo } from '../data/personalInfo';
import { OptimizedImage } from '../components/OptimizedImage';
import { SectionHeading } from '../components/SectionHeading';

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="border-b border-slate-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering practical software with an AI-driven mindset"
          description="Combining undergraduate studies in Artificial Intelligence with hands-on full-stack application development."
        />

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-card p-3">
              <OptimizedImage
                src={personalInfo.profileImage.src}
                alt={personalInfo.profileImage.alt}
                aspectClassName="aspect-[6/7]"
                className="rounded-xl border border-slate-800"
              />
              {personalInfo.profileImage.isPlaceholder && (
                <div className="mt-3 flex items-center justify-between px-1.5 pb-1">
                  <span className="font-mono text-xs text-slate-500">
                    Portrait placeholder
                  </span>
                  <span className="font-mono text-xs text-sky-400">
                    Replace in public/images/
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              {personalInfo.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {personalInfo.aboutHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-800/80 bg-card p-4 transition-colors hover:border-slate-700"
                >
                  <div className="font-mono text-xs uppercase tracking-wider text-sky-400">
                    {item.label}
                  </div>
                  <div className="mt-1.5 text-sm font-medium leading-snug text-slate-100">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
