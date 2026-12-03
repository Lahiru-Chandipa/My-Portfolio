import { motion, useReducedMotion } from 'framer-motion';
import {
  BrainCircuit,
  Database,
  Layout,
  Server,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { SkillCategory, SkillCategoryId } from '../data/skills';

const categoryIcons: Record<SkillCategoryId, LucideIcon> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  ai: BrainCircuit,
  tools: Wrench,
};

interface SkillCardProps {
  category: SkillCategory;
  index: number;
  className?: string;
}

export function SkillCard({ category, index, className = '' }: SkillCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = categoryIcons[category.id];

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-card p-6 transition-colors duration-200 hover:border-slate-700 ${className}`}
    >
      <div>
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/15 text-sky-400">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-100">
                {category.title}
              </h3>
              <p className="text-sm text-slate-400">{category.subtitle}</p>
            </div>
          </div>
          <span className="font-mono text-sm text-slate-400">
            {String(category.items.length).padStart(2, '0')}
          </span>
        </div>

        <ul className="flex flex-wrap gap-2" aria-label={`${category.title} technologies`}>
          {category.items.map((item) => (
            <li
              key={item.name}
              className="rounded-lg border border-slate-800 bg-panel px-3.5 py-1.5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-sky-400/40"
            >
              {item.name}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
