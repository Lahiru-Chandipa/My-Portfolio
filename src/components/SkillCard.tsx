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
      {...scrollRevealProps(prefersReducedMotion, { delay: index * 0.05, y: 18 })}
      {...cardHoverProps(prefersReducedMotion)}
      className={`group flex flex-col justify-between rounded-2xl border border-slate-700/70 bg-card p-6 transition-colors duration-200 hover:border-sky-400/45 hover:shadow-lg hover:shadow-sky-500/5 ${className}`}
    >
      <div>
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/15 text-sky-400 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-100">{category.title}</h3>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-300">{category.subtitle}</p>
            </div>
          </div>
          <span className="font-mono text-xs font-medium text-slate-300">
            {String(category.items.length).padStart(2, '0')}
          </span>
        </div>

        <motion.ul
          variants={prefersReducedMotion ? undefined : staggerContainerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-40px' }}
          className="flex flex-wrap gap-2.5"
          aria-label={`${category.title} technologies`}
        >
          {category.items.map(({ name }) => (
            <motion.li
              key={name}
              variants={prefersReducedMotion ? undefined : staggerItemVariants}
              whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="rounded-lg border border-slate-600/80 bg-slate-800/85 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-sky-400/60 hover:bg-sky-400/15 hover:text-sky-300"
            >
              {name}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.article>
  );
}
