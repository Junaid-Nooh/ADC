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

/**
 * Quiet, editorial filter row for listings — a slim search field above a row of
 * restrained filter toggles, optional sort, and a result count. Search filters
 * live on type (no loud submit button). Deliberately not SaaS table chrome.
 * Token-only, RTL-safe; the active toggle uses a soft brand tint, not a hard invert.
 */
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

  const handleSearch = (value: string) => {
    setTerm(value);
    onSearch?.(value);
  };

  const hasSearch = Boolean(searchPlaceholder);

  return (
    <div className="page-x pt-12">
      {hasSearch && (
        <form role="search" onSubmit={(e) => e.preventDefault()} className="max-w-md">
          <label className="sr-only" htmlFor="search-input">{searchAriaLabel}</label>
          <div className="flex items-center gap-3 border border-divider rounded-pill px-5 py-2.5 bg-surface focus-within:border-brand transition-colors">
            <span aria-hidden="true" className="text-foreground-subtle">⌕</span>
            <input
              id="search-input"
              type="search"
              value={term}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchAriaLabel}
              className="flex-1 bg-transparent outline-none text-body-md placeholder:text-foreground-subtle"
            />
          </div>
        </form>
      )}

      {(filters.length > 0 || sortOptions.length > 0) && (
        <div className={`flex flex-wrap items-center justify-between gap-4 ${hasSearch ? 'mt-6' : ''}`}>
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
                    className={`text-body-sm px-4 py-1.5 rounded-pill transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                      isActive
                        ? 'bg-brand/10 text-brand'
                        : 'text-foreground-muted hover:text-foreground'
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
        <p className="text-body-sm text-foreground-muted mt-6">{resultsSummary}</p>
      )}
    </div>
  );
}
