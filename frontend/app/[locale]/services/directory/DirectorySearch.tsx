'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import Button from '@/components/Button';

interface Props {
  searchPlaceholder: string;
  filterSector: string;
  filterSize: string;
  filterArea: string;
  submitLabel: string;
  viewProfile: string;
}

const MOCK_COMPANIES = [
  { name: 'Al Noor Trading LLC', sector: 'Trading', size: 'SME', area: 'Abu Dhabi' },
  { name: 'Gulf Tech Solutions', sector: 'Technology', size: 'Corporate', area: 'Abu Dhabi' },
  { name: 'Emirates Advisory Group', sector: 'Consulting', size: 'SME', area: 'Al Ain' },
  { name: 'Al Mansouri Manufacturing', sector: 'Manufacturing', size: 'Corporate', area: 'Abu Dhabi' },
  { name: 'Abu Dhabi Logistics Co.', sector: 'Logistics', size: 'Corporate', area: 'Abu Dhabi' },
  { name: 'Hamdan Trading Est.', sector: 'Trading', size: 'Sole Proprietor', area: 'Al Gharbia' },
];

export default function DirectorySearch({
  searchPlaceholder, filterSector, filterSize, filterArea: _filterArea, submitLabel, viewProfile
}: Props) {
  const t = useTranslations('directory');
  const locale = useLocale();
  const [query, setQuery] = useState('');
  const filtered = MOCK_COMPANIES.filter((c) =>
    !query || c.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      {/* Search */}
      <section className="page-x section-y-sm bg-page">
        <div className="flex flex-wrap gap-4">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="flex-1 min-w-72 border border-divider rounded-card px-5 py-3 text-body-md focus:outline-none focus:border-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          />
          <select className="border border-divider rounded-card px-4 py-3 text-body-sm text-foreground-muted focus:outline-none">
            <option>{filterSector}</option>
          </select>
          <select className="border border-divider rounded-card px-4 py-3 text-body-sm text-foreground-muted focus:outline-none">
            <option>{filterSize}</option>
          </select>
          <Button variant="solid-dark" size="md">{submitLabel}</Button>
        </div>
      </section>

      {/* Results */}
      <section className="page-x section-y-sm">
        <p className="text-body-sm text-foreground-subtle mb-6">{t('results.showing', { count: filtered.length })}</p>
        <div className="divide-y divide-divider/60">
          {filtered.map((company) => (
            <div key={company.name} className="py-5 flex items-center justify-between gap-6">
              <div>
                <h3 className="text-body-lg font-medium">{company.name}</h3>
                <p className="text-body-sm text-foreground-subtle mt-0.5">{company.sector} · {company.size} · {company.area}</p>
              </div>
              <Button variant="outline-dark" size="sm" href={`/${locale}/services/directory`}>
                {viewProfile}
              </Button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
