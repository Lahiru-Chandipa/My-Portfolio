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
import {
  cardHoverProps,
  scrollRevealProps,
  staggerContainerVariants,
  staggerItemVariants,
} from '../utils/motion';

const CATEGORY_ICONS: Record<SkillCategoryId, LucideIcon> = {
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
  const Icon = CATEGORY_ICONS[category.id];

  return (
    <motion.article
      {...scrollRevealProps(prefersReducedMotion, { delay: index * 0.09 })}
      {...cardHoverProps(prefersReducedMotion, -4)}
      className={`group flex flex-col justify-between rounded-2xl border border-cobalt/40 bg-card p-5 sm:p-6 lg:p-7 transition-[border-color,background-color,box-shadow] duration-300 ease-out hover:border-azure/70 hover:bg-[#0C2652] hover:shadow-lg hover:shadow-cobalt/20 ${className}`}
    >
      <div>
        <div className="mb-5 flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-azure/30 bg-cobalt/35 text-azure transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-rotate-3">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-semibold text-frost">{category.title}</h3>
        </div>

        <motion.ul
          variants={prefersReducedMotion ? undefined : staggerContainerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.16 }}
          className="flex flex-wrap gap-2.5"
          aria-label={`${category.title} technologies`}
        >
          {category.items.map(({ name }) => (
            <motion.li
              key={name}
              variants={prefersReducedMotion ? undefined : staggerItemVariants}
              className="rounded-lg border border-cobalt/45 bg-surface px-3.5 py-1.5 text-xs font-medium text-frost transition-[border-color,background-color,color,transform] duration-250 [@media(hover:hover)]:hover:-translate-y-0.5 hover:border-azure hover:bg-azure hover:text-canvas sm:text-sm"
            >
              {name}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.article>
  );
}
