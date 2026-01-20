import type { FilterType } from "./types/main";

interface TodoFiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

function TodoFilters({ currentFilter, onFilterChange }: TodoFiltersProps) {
  const filters: FilterType[] = ["all", "active", "completed"];

  return (
    <div className="filters">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={currentFilter === filter ? "active" : ""}
        >
          {filter.charAt(0).toUpperCase() + filter.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default TodoFilters;
