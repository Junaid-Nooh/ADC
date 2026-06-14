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
    images?: [string, string, string];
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
      {closingCta && <ClosingCTASection {...closingCta} />}
      <Footer />
    </>
  );
}
