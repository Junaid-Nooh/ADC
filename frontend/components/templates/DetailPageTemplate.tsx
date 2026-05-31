import type { ReactNode } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import PageHero from '../blocks/PageHero';
import CTABanner from '../blocks/CTABanner';

interface HeroProps {
  eyebrow?: string;
  title: string;
  body?: string;
  cta?: { label: string; href?: string };
  breadcrumb?: { label: string; href?: string }[];
  imageLabel?: string;
}

interface DetailPageTemplateProps {
  hero: HeroProps;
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

export default function DetailPageTemplate({
  hero,
  children,
  closingCta,
}: DetailPageTemplateProps) {
  return (
    <>
      <Navbar />
      <PageHero {...hero} size="md" />
      <main>{children}</main>
      {closingCta && <CTABanner {...closingCta} />}
      <Footer />
    </>
  );
}
