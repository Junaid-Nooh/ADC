import { Section } from '../_helpers';
import { Container, Stack, Grid } from '@/components/primitives';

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
    </>
  );
}
