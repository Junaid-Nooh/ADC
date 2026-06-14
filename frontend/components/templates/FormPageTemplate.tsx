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
  imageSrc?: string;
}

interface FormPageTemplateProps {
  hero: HeroProps;
  /** Hero height. Defaults to `sm`. */
  heroSize?: 'sm' | 'md' | 'full';
  formSlot: ReactNode;
  sidePanelSlot?: ReactNode;
  /** Optional sections rendered full-width below the form, before the footer (e.g. FAQ, CTA). */
  children?: ReactNode;
}

export default function FormPageTemplate({
  hero,
  heroSize = 'sm',
  formSlot,
  sidePanelSlot,
  children,
}: FormPageTemplateProps) {
  return (
    <>
      <Navbar />
      <PageHero {...hero} size={heroSize} />
      <main className="page-x section-y-md">
        <div
          className={`grid gap-12 ${sidePanelSlot ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'}`}
        >
          <div className={sidePanelSlot ? 'lg:col-span-7' : ''}>{formSlot}</div>
          {sidePanelSlot && <aside className="lg:col-span-5">{sidePanelSlot}</aside>}
        </div>
      </main>
      {children}
      <Footer />
    </>
  );
}
