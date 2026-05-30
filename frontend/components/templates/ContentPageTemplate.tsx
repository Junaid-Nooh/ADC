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

interface ContentPageTemplateProps {
  hero: HeroProps;
  children: ReactNode;
}

export default function ContentPageTemplate({
  hero,
  children,
}: ContentPageTemplateProps) {
  return (
    <>
      <Navbar />
      <PageHero {...hero} size="md" />
      <main>{children}</main>
      <Footer />
    </>
  );
}
