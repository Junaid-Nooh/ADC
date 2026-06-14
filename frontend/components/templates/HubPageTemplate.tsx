import type { ReactNode } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import PageHero from '../blocks/PageHero';
import StickySubNav from '../StickySubNav';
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
}

interface AnchorItem {
  id: string;
  label: string;
  href: string;
}

interface HubPageTemplateProps {
  hero: HeroProps;
  /** Hero height. Defaults to `md`. Use `full` for an immersive landing hero. */
  heroSize?: 'md' | 'full';
  anchors?: AnchorItem[];
  children: ReactNode;
  closingCta?: {
    eyebrow?: string;
    title: string;
    body?: string;
    primaryCta?: { label: string; href?: string };
    secondaryCta?: { label: string; href?: string };
    images?: [string, string, string];
  };
}

export default function HubPageTemplate({
  hero,
  heroSize = 'md',
  anchors,
  children,
  closingCta,
}: HubPageTemplateProps) {
  return (
    <>
      <Navbar />
      <PageHero {...hero} size={heroSize} />
      {anchors && anchors.length > 0 && <StickySubNav items={anchors} />}
      {/* bg-page: warm off-white floor so white cards lift via surface + shadow */}
      <main className="bg-page">{children}</main>
      {closingCta && <ClosingCTASection {...closingCta} />}
      <Footer />
    </>
  );
}
