'use client';

import { FilterCategory } from '@/types/fleet';
import { cn } from '@/lib/utils';

interface Props {
  categories: FilterCategory[];
  active: FilterCategory;
  onFilterChange: (category: FilterCategory) => void;
}

export default function CategoryFilter({ categories, active, onFilterChange }: Props) {
  return (
    <div className="flex justify-center mb-10 md:mb-14 -mx-5 px-5 sm:mx-0 sm:px-0">
      <div className="inline-flex gap-1 sm:gap-1.5 p-1 rounded-xl bg-surface border border-border overflow-x-auto max-w-full scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onFilterChange(cat)}
            className={cn(
              'px-3 sm:px-5 py-2 rounded-lg text-[12px] sm:text-[13px] font-medium whitespace-nowrap transition-all duration-300 min-h-[38px] sm:min-h-[40px] tracking-wide flex-shrink-0',
              active === cat
                ? 'bg-gold text-background shadow-[0_2px_10px_rgba(201,168,76,0.25)]'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
