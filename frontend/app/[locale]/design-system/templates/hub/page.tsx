import { HubPageTemplate } from '@/components/templates';
import { ProgrammeStrip } from '@/components/blocks';

export default function HubTemplateDemo() {
  return (
    <HubPageTemplate
      hero={{
        eyebrow: 'Network',
        title: 'Our affiliates',
        body: 'Seven specialised affiliates supporting every dimension of business growth.',
      }}
      anchors={[
        { id: 'arbitratead', label: 'arbitrateAD', href: '#arbitratead' },
        { id: 'skea', label: 'SKEA', href: '#skea' },
        { id: 'adybc', label: 'ADYBC', href: '#adybc' },
        { id: 'efa', label: 'EFA', href: '#efa' },
      ]}
      closingCta={{
        variant: 'dark',
        title: 'Want to learn more?',
        primaryCta: { label: 'Contact us', href: '#' },
        secondaryCta: { label: 'Apply', href: '#' },
      }}
    >
      <ProgrammeStrip
        items={[
          { id: 'arbitratead', eyebrow: 'Affiliate', title: 'arbitrateAD', body: 'Dispute resolution.', cta: { label: 'Visit', href: '#' } },
          { id: 'skea', eyebrow: 'Affiliate', title: 'SKEA', body: 'Sheikh Khalifa Excellence Award.', cta: { label: 'Visit', href: '#' } },
          { id: 'adybc', eyebrow: 'Affiliate', title: 'ADYBC', body: 'Young Business Council.', cta: { label: 'Visit', href: '#' } },
          { id: 'efa', eyebrow: 'Affiliate', title: 'EFA', body: 'Emirati Family Business Association.', cta: { label: 'Visit', href: '#' } },
        ]}
      />
    </HubPageTemplate>
  );
}
