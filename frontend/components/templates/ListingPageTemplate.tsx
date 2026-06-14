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
  /** Real atmospheric image — required for a finished hero (no grey placeholder). */
  imageSrc?: string;
  cta?: { label: string; href?: string };
  secondaryCta?: { label: string; href?: string };
  showCrosshair?: boolean;
  crosshairVertical?: boolean;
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
      {/* bg-page: warm off-white floor so white listing cards lift via surface + shadow */}
      <main className="bg-page">{children}</main>
      {paginationSlot && <div className="page-x section-y-sm">{paginationSlot}</div>}
      <Footer />
    </>
  );
}
