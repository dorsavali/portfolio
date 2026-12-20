import type { StackFilter } from "@/data/technologies";

interface FilterOption {
  id: StackFilter;
  label: string;
}

interface StackFiltersProps {
  activeFilter: StackFilter;
  ariaLabel: string;
  filters: FilterOption[];
  onChange: (filter: StackFilter) => void;
}

export default function StackFilters({
  activeFilter,
  ariaLabel,
  filters,
  onChange,
}: StackFiltersProps) {
  return (
    <div className="stack-filters" role="group" aria-label={ariaLabel}>
      {filters.map((filter) => (
        <button
          key={filter.id}
          className="stack-filter"
          type="button"
          aria-pressed={activeFilter === filter.id}
          onClick={() => onChange(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
