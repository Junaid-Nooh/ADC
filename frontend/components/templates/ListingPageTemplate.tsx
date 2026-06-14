import type { ReactNode } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import PageHero from '../blocks/PageHero';

interface HeroProps {
  eyebrow?: string;
  title: string;
  body?: string;
  breadcrumb?: { label: string; href?: string }[];
  imageLabel?: string;
}

interface ListingPageTemplateProps {
  hero: HeroProps;
  filtersSlot?: ReactNode;
  children: ReactNode;
  paginationSlot?: ReactNode;
}

export default function ListingPageTemplate({
  hero,
  filtersSlot,
  children,
  paginationSlot,
}: ListingPageTemplateProps) {
  return (
    <>
      <Navbar />
      <PageHero {...hero} size="md" />
      {filtersSlot}
      <main>{children}</main>
      {paginationSlot && <div className="page-x section-y-sm">{paginationSlot}</div>}
      <Footer />
    </>
  );
}
