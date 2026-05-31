import { ContentPageTemplate } from '@/components/templates';
import SectionHeader from '@/components/SectionHeader';
import { VisionMissionPanel, LeadershipGrid } from '@/components/blocks';

export default function ContentTemplateDemo() {
  return (
    <ContentPageTemplate
      hero={{
        eyebrow: 'Who we are',
        title: 'About ADCCI',
        body: 'A network of affiliates supporting business growth in Abu Dhabi.',
      }}
    >
      <section className="page-x section-y-md">
        <SectionHeader
          eyebrow="Our story"
          title="55 years of service"
          body="Founded in 1969, ADCCI has been the voice of business in Abu Dhabi for over half a century."
        />
      </section>
      <VisionMissionPanel
        visionLabel="Vision"
        missionLabel="Mission"
        vision={{ title: 'A thriving economy', body: 'To be the most trusted partner for sustainable growth.' }}
        mission={{ title: 'Empower every business', body: 'Provide the services, connections and advocacy businesses need.' }}
      />
      <LeadershipGrid
        header={{ eyebrow: 'Our people', title: 'Leadership' }}
        groups={[{
          id: 'board',
          label: 'Board',
          people: Array.from({ length: 6 }).map((_, i) => ({
            id: String(i),
            name: `Member ${i + 1}`,
            role: 'Board member',
          })),
        }]}
      />
    </ContentPageTemplate>
  );
}
