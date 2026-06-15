import { getTranslations } from 'next-intl/server';
import { DetailPageTemplate } from '@/components/templates';
import { RequestInterestForm } from '@/components/blocks';
import ProcessStepsSection from '@/components/blocks/ProcessStepsSection';

export default async function BusinessMatchmakingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'businessMatchmaking' });

  return (
    <DetailPageTemplate
      hero={{
        title: t('hero.title'),
        body: t('hero.body'),
        imageSrc: '/images/placeholders/membership-hero.png',
        imageLabel: 'Business matchmaking',
        cta: { label: t('request.title'), href: '#request' },
      }}
    >
      <ProcessStepsSection
        eyebrow={t('how.eyebrow')}
        title={t('how.title')}
        steps={[0, 1, 2, 3].map((i) => ({
          image: `/images/arbitratead-process-0${i + 1}.png`,
          title: t(`how.s${i}Title`),
          body: t(`how.s${i}Body`),
        }))}
      />

      <RequestInterestForm
        id="request"
        eyebrow={t('request.eyebrow')}
        title={t('request.title')}
        body={t('request.body')}
        aside={{
          points: [0, 1, 2].map((i) => t(`request.point${i}`)),
          assurance: t('request.assurance'),
        }}
        submitLabel={t('request.submit')}
        success={{
          title: t('request.successTitle'),
          body: t('request.successBody'),
          nextLabel: t('request.successNext'),
          nextHref: `/${locale}/grow/connect`,
        }}
        requiredMsg={t('form.required')}
        invalidEmailMsg={t('form.invalidEmail')}
        fields={[
          { id: 'company', label: t('request.company'), required: true, autoComplete: 'organization' },
          { id: 'email', label: t('request.email'), type: 'email', required: true, autoComplete: 'email' },
          {
            id: 'sector',
            label: t('request.sector'),
            type: 'select',
            required: true,
            placeholder: t('request.sectorSelectPlaceholder'),
            options: (['energy', 'technology', 'construction', 'finance', 'healthcare', 'tourism', 'manufacturing', 'retail', 'education', 'other'] as const).map(
              (key) => ({ value: key, label: t(`request.sectorOptions.${key}`) }),
            ),
          },
          { id: 'looking', label: t('request.looking'), type: 'textarea', hint: t('request.lookingHint'), placeholder: t('request.lookingPlaceholder') },
        ]}
      />
    </DetailPageTemplate>
  );
}
