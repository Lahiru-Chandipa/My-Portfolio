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
  className = 'mb-10 md:mb-12 lg:mb-14',
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === 'center';

  return (
    <motion.div
      {...scrollRevealProps(prefersReducedMotion)}
      className={`${className} ${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}
    >
      <h2 className="text-2xl font-bold tracking-tight text-frost sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 sm:mt-5 text-sm leading-[1.7] text-ice sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
