import type { ReactNode } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import PageHero from '../blocks/PageHero';
import ClosingCTASection from '../blocks/ClosingCTASection';

interface HeroProps {
  eyebrow?: string;
  title: string;
  body?: string;
  cta?: { label: string; href?: string };
  secondaryCta?: { label: string; href?: string };
  breadcrumb?: { label: string; href?: string }[];
  imageLabel?: string;
  imageSrc?: string;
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

interface HubPageTemplateProps {
  hero: HeroProps;
  /** Hero height. Defaults to `md`. `lg` (70vh) suits a glass-panel lead-hero; `full` for an immersive landing hero. */
  heroSize?: 'md' | 'lg' | 'full';
  children: ReactNode;
  closingCta?: {
    eyebrow?: string;
    title: string;
    // Required — a closing CTA always pairs its title with a line of copy.
    body: string;
    primaryCta?: { label: string; href?: string };
    secondaryCta?: { label: string; href?: string };
    images?: [string, string, string];
  };
}

export default function HubPageTemplate({
  hero,
  heroSize = 'md',
  children,
  closingCta,
}: HubPageTemplateProps) {
  return (
    <>
      <Navbar />
      <PageHero {...hero} size={heroSize} />
      {/* bg-page: warm off-white floor so white cards lift via surface + shadow */}
      <main className="bg-page">{children}</main>
      {closingCta && <ClosingCTASection {...closingCta} />}
      <Footer />
    </>
  );
}
