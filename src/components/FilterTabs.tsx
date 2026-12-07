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
            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-[background-color,border-color,color,transform,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${
              isSelected
                ? 'bg-azure font-semibold text-canvas shadow-md shadow-cobalt/30'
                : 'border border-cobalt/45 bg-card text-ice hover:border-azure hover:text-frost'
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
