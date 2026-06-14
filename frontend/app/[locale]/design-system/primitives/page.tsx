import { Section } from '../_helpers';
import { Container, Stack, Grid } from '@/components/primitives';
import Monogram from '@/components/primitives/Monogram';
import CarouselRailDemo from './CarouselRailDemo';

const Box = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-brand/10 border border-brand/30 rounded-card p-3 text-ui-md text-foreground">
    {children}
  </div>
);

export default function PrimitivesPage() {
  return (
    <>
      <Section title="Container" description="Width-capped, page-padding wrapper. size: default | narrow | wide | full.">
        <Stack gap={4}>
          {(['default', 'narrow', 'wide', 'full'] as const).map((size) => (
            <div key={size}>
              <p className="text-ui-sm uppercase tracking-widest text-foreground-subtle mb-2">size = {size}</p>
              <Container size={size}>
                <Box>Container content (size={size})</Box>
              </Container>
            </div>
          ))}
        </Stack>
      </Section>

      <Section title="Stack" description="Flex direction + token-aware gap.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-ui-sm uppercase tracking-widest text-foreground-subtle mb-2">direction=col gap=4</p>
            <Stack gap={4}>
              <Box>One</Box>
              <Box>Two</Box>
              <Box>Three</Box>
            </Stack>
          </div>
          <div>
            <p className="text-ui-sm uppercase tracking-widest text-foreground-subtle mb-2">direction=row gap=2</p>
            <Stack direction="row" gap={2}>
              <Box>One</Box>
              <Box>Two</Box>
              <Box>Three</Box>
            </Stack>
          </div>
        </div>
      </Section>

      <Section title="Grid" description="Responsive column counts and gap.">
        <Grid cols={1} mdCols={2} lgCols={4} gap={4}>
          {Array.from({ length: 8 }).map((_, i) => <Box key={i}>Cell {i + 1}</Box>)}
        </Grid>
      </Section>

      <Section title="Section" description="Vertical padding + background. Showcased as full-bleed rows below.">
        <p className="text-body-md text-foreground-muted">Used as a section wrapper everywhere. See the Tokens and Blocks pages for live examples.</p>
      </Section>

      <Section title="Monogram" description="Honest initials avatar — the attribution chip for testimonials/quotes (never a face or stock portrait). size: sm | md · tone: brand | neutral. Consumes lib/initials.ts.">
        <div className="flex flex-wrap items-center gap-8">
          <div className="flex flex-col items-center gap-2">
            <Monogram name="Lorem Ipsum" size="sm" tone="brand" />
            <p className="text-ui-sm text-foreground-subtle">sm · brand</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Monogram name="Dolor Sit" size="md" tone="brand" />
            <p className="text-ui-sm text-foreground-subtle">md · brand</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Monogram name="Amet Consectetur" size="md" tone="neutral" />
            <p className="text-ui-sm text-foreground-subtle">md · neutral</p>
          </div>
        </div>
      </Section>

      <Section title="CarouselRail" description="Framing side-column for a carousel/spotlight: (eyebrow or hanging counter) → title → body → nav, one left-aligned stack. Tone-aware; pure layout (no entrance motion of its own). Used by TestimonialSpotlight and SectorReportsSection.">
        <CarouselRailDemo />
      </Section>
    </>
  );
}
