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
            className={`rounded-md px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${isSelected
              ? 'bg-sky-400 font-semibold text-slate-950 shadow-sm shadow-sky-500/20'
              : 'border border-slate-700/80 bg-card text-slate-200 hover:border-sky-400/50 hover:text-white'
              }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
