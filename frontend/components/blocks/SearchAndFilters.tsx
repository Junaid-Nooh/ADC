'use client';

import { useState } from 'react';

interface Filter {
  id: string;
  label: string;
}

interface SortOption {
  value: string;
  label: string;
}

interface SearchAndFiltersProps {
  searchPlaceholder: string;
  filters?: Filter[];
  defaultFilter?: string;
  sortOptions?: SortOption[];
  searchAriaLabel?: string;
  filtersAriaLabel?: string;
  sortAriaLabel?: string;
  resultsSummary?: string;
  onSearch?: (term: string) => void;
  onFilterChange?: (id: string) => void;
  onSortChange?: (value: string) => void;
}

export default function SearchAndFilters({
  searchPlaceholder,
  filters = [],
  defaultFilter,
  sortOptions = [],
  searchAriaLabel = 'Search',
  filtersAriaLabel,
  sortAriaLabel,
  resultsSummary,
  onSearch,
  onFilterChange,
  onSortChange,
}: SearchAndFiltersProps) {
  const [active, setActive] = useState(defaultFilter ?? filters[0]?.id);
  const [term, setTerm] = useState('');

  const handleFilter = (id: string) => {
    setActive(id);
    onFilterChange?.(id);
  };

  return (
    <div className="page-x section-y-sm">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          onSearch?.(term);
        }}
        className="flex items-center gap-3 border border-divider rounded-pill px-5 py-3 mb-6 bg-surface"
      >
        <span aria-hidden="true" className="text-foreground-subtle">⌕</span>
        <label className="sr-only" htmlFor="search-input">{searchAriaLabel}</label>
        <input
          id="search-input"
          type="search"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchAriaLabel}
          className="flex-1 bg-transparent outline-none text-body-md"
        />
        <button
          type="submit"
          className="bg-brand text-surface text-body-sm font-medium px-5 py-1.5 rounded-pill"
        >
          {searchAriaLabel}
        </button>
      </form>

      {(filters.length > 0 || sortOptions.length > 0) && (
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          {filters.length > 0 && (
            <div role="tablist" aria-label={filtersAriaLabel} className="flex flex-wrap gap-2">
              {filters.map((f) => {
                const isActive = f.id === active;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilter(f.id)}
                    className={`text-body-sm px-4 py-1.5 rounded-pill border transition-colors ${
                      isActive
                        ? 'bg-foreground text-surface border-foreground'
                        : 'bg-surface text-foreground-muted border-divider hover:border-foreground'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          )}
          {sortOptions.length > 0 && (
            <select
              aria-label={sortAriaLabel}
              onChange={(e) => onSortChange?.(e.target.value)}
              className="text-body-sm border border-divider rounded-btn px-3 py-1.5 bg-surface text-foreground"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          )}
        </div>
      )}

      {resultsSummary && (
        <p className="text-body-sm text-foreground-muted">{resultsSummary}</p>
      )}
    </div>
  );
}
