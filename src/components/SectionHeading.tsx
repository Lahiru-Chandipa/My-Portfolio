import { motion, useReducedMotion } from 'framer-motion';
import { scrollRevealProps } from '../utils/motion';

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  title,
  description,
  align = 'center',
  className = 'mb-12',
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === 'center';

  return (
    <motion.div
      {...scrollRevealProps(prefersReducedMotion, { margin: '-80px' })}
      className={`${className} ${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}
    >
      <h2 className="text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
