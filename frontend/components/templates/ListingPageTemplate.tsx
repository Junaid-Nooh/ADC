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
  /**
   * Glass-panel hero (e.g. an editorial lead-as-hero): full-bleed image + a
   * frosted glass content card. Omit `logoSrc` for editorial leads.
   */
  panel?: { logoSrc?: string; logoAlt?: string; logoWidth?: number; logoHeight?: number };
  /** Side the glass panel sits on (logical — flips in RTL). Default `start`. */
  panelSide?: 'start' | 'end';
  /** Image-resilience treatment for panel heroes over unpredictable photos. */
  panelScrim?: boolean;
}

interface ListingPageTemplateProps {
  hero: HeroProps;
  /** Hero height. Defaults to `md`. `lg` (70vh) suits a glass-panel lead-hero. */
  heroSize?: 'md' | 'lg' | 'full';
  filtersSlot?: ReactNode;
  children: ReactNode;
  paginationSlot?: ReactNode;
}

export default function ListingPageTemplate({
  hero,
  heroSize = 'md',
  filtersSlot,
  children,
  paginationSlot,
}: ListingPageTemplateProps) {
  return (
    <>
      <Navbar />
      <PageHero {...hero} size={heroSize} />
      {filtersSlot}
      {/* bg-page: warm off-white floor so white listing cards lift via surface + shadow */}
      <main className="bg-page">{children}</main>
      {paginationSlot && <div className="page-x section-y-sm">{paginationSlot}</div>}
      <Footer />
    </>
  );
}
