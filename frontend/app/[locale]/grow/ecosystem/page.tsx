import { getTranslations } from 'next-intl/server';
import { HubPageTemplate } from '@/components/templates';

// TODO: Ecosystem Building hub content — copy to be supplied.
// See HUMAN-TASKS.md for details.

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function EcosystemBuildingPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ecosystem' });

  return (
    <HubPageTemplate
      hero={{
        title: t('hero.title'),
        body: t('hero.body'),
        imageSrc: '/images/about/about-page-bg.png',
        imageLabel: t('hero.imageLabel'),
      }}
    >
      {/* TODO: Ecosystem Building hub sections — content pending */}
      <></>
    </HubPageTemplate>
  );
}
