'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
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
  searchPlaceholder, filterSector, filterSize, filterArea, submitLabel, viewProfile
}: Props) {
  const t = useTranslations('directory');
  const [query, setQuery] = useState('');
  const filtered = MOCK_COMPANIES.filter((c) =>
    !query || c.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      {/* Search */}
      <section className="relative page-x py-10 border-b border-black/8 bg-black/[0.02]">
        <div className="flex flex-wrap gap-4">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="flex-1 min-w-[280px] border border-black/15 rounded-lg px-5 py-3 text-[15px] focus:outline-none focus:border-black/40"
          />
          <select className="border border-black/15 rounded-lg px-4 py-3 text-[14px] text-black/60 focus:outline-none">
            <option>{filterSector}</option>
            <option>Technology</option>
            <option>Trading</option>
            <option>Manufacturing</option>
          </select>
          <select className="border border-black/15 rounded-lg px-4 py-3 text-[14px] text-black/60 focus:outline-none">
            <option>{filterSize}</option>
            <option>Sole Proprietor</option>
            <option>SME</option>
            <option>Corporate</option>
          </select>
          <Button variant="solid-dark" size="md">{submitLabel}</Button>
        </div>
      </section>

      {/* Results */}
      <section className="relative page-x py-16">
        <p className="text-[13px] text-black/40 mb-6">{t('results.showing', { count: filtered.length })}</p>
        <div className="space-y-0">
          {filtered.map((company) => (
            <div key={company.name} className="border-t border-black/8 py-5 flex items-center justify-between gap-6">
              <div>
                <h3 className="text-[18px] font-medium">{company.name}</h3>
                <p className="text-[13px] text-black/40 mt-0.5">{company.sector} · {company.size} · {company.area}</p>
              </div>
              <Button variant="outline-dark" size="sm" href="/directory">
                {viewProfile}
              </Button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
