import { motion, useReducedMotion } from 'framer-motion';

interface FilterTabsProps<T extends string> {
  options: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

export function FilterTabs<T extends string>({
  options,
  selected,
  onSelect,
  ariaLabel,
  className = '',
}: FilterTabsProps<T>) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div role="tablist" aria-label={ariaLabel} className={`flex flex-wrap gap-2.5 ${className}`}>
      {options.map((option) => {
        const isSelected = selected === option;
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(option)}
            className={`relative rounded-xl border px-4 py-2 text-xs sm:text-sm transition-[border-color,color,transform] duration-200 active:scale-[0.97] cursor-pointer ${
              isSelected
                ? 'border-azure font-semibold text-canvas'
                : 'border-cobalt/45 bg-card font-medium text-ice [@media(hover:hover)]:hover:-translate-y-0.5 hover:border-azure hover:text-frost'
            }`}
          >
            {isSelected && (
              <motion.span
                layoutId={prefersReducedMotion ? undefined : 'filter-tab-active-pill'}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-0 rounded-[11px] bg-azure shadow-md shadow-cobalt/30"
              />
            )}
            <span className="relative z-10">{option}</span>
          </button>
        );
      })}
    </div>
  );
}
