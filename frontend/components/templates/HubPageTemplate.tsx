import type { ReactNode } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import PageHero from '../blocks/PageHero';
import StickySubNav from '../StickySubNav';
import CTABanner from '../blocks/CTABanner';

interface HeroProps {
  eyebrow?: string;
  title: string;
  body?: string;
  cta?: { label: string; href?: string };
  secondaryCta?: { label: string; href?: string };
  breadcrumb?: { label: string; href?: string }[];
  imageLabel?: string;
}

interface AnchorItem {
  id: string;
  label: string;
  href: string;
}

interface HubPageTemplateProps {
  hero: HeroProps;
  anchors?: AnchorItem[];
  children: ReactNode;
  closingCta?: {
    eyebrow?: string;
    title: string;
    body?: string;
    primaryCta?: { label: string; href?: string };
    secondaryCta?: { label: string; href?: string };
    variant?: 'dark' | 'brand' | 'light';
  };
}

export default function HubPageTemplate({
  hero,
  anchors,
  children,
  closingCta,
}: HubPageTemplateProps) {
  return (
    <>
      <Navbar />
      <PageHero {...hero} size="md" />
      {anchors && anchors.length > 0 && <StickySubNav items={anchors} />}
      <main>{children}</main>
      {closingCta && <CTABanner {...closingCta} />}
      <Footer />
    </>
  );
}
