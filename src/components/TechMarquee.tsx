import { useReducedMotion } from 'framer-motion';
import { skillCategories } from '../data/skills';

const ALL_SKILLS = skillCategories.flatMap(({ items }) => items.map(({ name }) => name));

export function TechMarquee() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className="mt-10 flex flex-wrap justify-center gap-2.5">
        {ALL_SKILLS.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-cobalt/45 bg-card px-3.5 py-1.5 font-mono text-xs text-frost"
          >
            {skill}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-label="Technology stack marquee"
      className="group relative mt-14 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,#061126_10%,#061126_90%,transparent)]"
    >
      <div className="animate-marquee flex w-max gap-3">
        {[...ALL_SKILLS, ...ALL_SKILLS].map((skill, index) => (
          <span
            key={`${skill}-${index}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-cobalt/45 bg-card px-4 py-2 font-mono text-xs font-medium text-frost transition-colors duration-200 hover:border-azure hover:text-azure"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-azure" aria-hidden="true" />
            <span>{skill}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
