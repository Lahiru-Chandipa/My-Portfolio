import { skillCategories } from '../data/skills';
import { SectionHeading } from '../components/SectionHeading';
import { SkillCard } from '../components/SkillCard';

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-slate-800/80 bg-panel/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies and tools I work with"
          description="Organized across frontend interfaces, backend services, databases, AI fundamentals, and everyday engineering tooling."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skillCategories.map((category, index) => {
            const spanClass =
              index < 3
                ? 'lg:col-span-2'
                : 'lg:col-span-3';
            return (
              <SkillCard
                key={category.id}
                category={category}
                index={index}
                className={spanClass}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
