import { SectionHeading } from '../components/SectionHeading';
import { SectionShell } from '../components/SectionShell';
import { SkillCard } from '../components/SkillCard';
import { TechMarquee } from '../components/TechMarquee';
import { skillCategories } from '../data/skills';

export function Skills() {
  return (
    <SectionShell id="skills">
      <SectionHeading
        title="Skills & Technologies"
        description="Technologies and tools I build with."
      />

      <div className="grid gap-4 sm:gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-6 lg:gap-7">
        {skillCategories.map((category, index) => (
          <SkillCard
            key={category.id}
            category={category}
            index={index}
            className={index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}
          />
        ))}
      </div>

      <TechMarquee />
    </SectionShell>
  );
}
