import { getTranslations } from 'next-intl/server';
import { DetailPageTemplate } from '@/components/templates';
import { ProcessFlow, RequestInterestForm } from '@/components/blocks';

export default async function BusinessMatchmakingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'businessMatchmaking' });

  return (
    <DetailPageTemplate
      hero={{
        title: t('hero.title'),
        imageSrc: '/images/placeholders/membership-hero.png',
        imageLabel: 'Business matchmaking',
        cta: { label: t('request.title'), href: '#request' },
      }}
    >
      <ProcessFlow
        eyebrow={t('how.eyebrow')}
        title={t('how.title')}
        steps={[0, 1, 2, 3].map((i) => ({ title: t(`how.s${i}Title`), body: t(`how.s${i}Body`) }))}
      />

      <RequestInterestForm
        id="request"
        eyebrow={t('request.eyebrow')}
        title={t('request.title')}
        body={t('request.body')}
        submitLabel={t('request.submit')}
        success={{ title: t('request.successTitle'), body: t('request.successBody') }}
        requiredMsg={t('form.required')}
        invalidEmailMsg={t('form.invalidEmail')}
        fields={[
          { id: 'company', label: t('request.company'), required: true },
          { id: 'email', label: t('request.email'), type: 'email', required: true },
          { id: 'sector', label: t('request.sector'), placeholder: t('request.sectorPlaceholder') },
          { id: 'looking', label: t('request.looking'), type: 'textarea', placeholder: t('request.lookingPlaceholder') },
        ]}
      />
    </DetailPageTemplate>
  );
}
