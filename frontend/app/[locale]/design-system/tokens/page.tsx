import { Section, Row, Swatch, Label } from '../_helpers';

const TYPE_SAMPLES: { className: string; name: string; meta: string }[] = [
  { className: 'text-display-1', name: 'Display 1', meta: '30 / 33 · weight 500' },
  { className: 'text-display-2', name: 'Display 2', meta: '26 / 32 · weight 500' },
  { className: 'text-display-3', name: 'Display 3', meta: '22 / 28 · weight 400' },
  { className: 'text-heading-1', name: 'Heading 1', meta: '15 / 20 · weight 600' },
  { className: 'text-body-lg', name: 'Body LG', meta: '15 / 24 · weight 300' },
  { className: 'text-body-md', name: 'Body MD', meta: '14 / 22 · weight 400' },
  { className: 'text-body-sm', name: 'Body SM', meta: '13 / 20 · weight 400' },
  { className: 'text-ui-md', name: 'UI MD', meta: '12 / 16 · weight 400' },
  { className: 'text-ui-sm', name: 'UI SM', meta: '11 / 14 · weight 400' },
  { className: 'text-badge', name: 'Badge', meta: '10 / 14 · weight 500' },
];

const SPACING = [1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24];

export default function TokensPage() {
  return (
    <>
      <Section title="Brand colors">
        <Row>
          <Swatch className="bg-brand" name="brand" value="#0082F0" />
          <Swatch className="bg-brand-accent" name="brand-accent" value="#4A7AED" />
          <Swatch className="bg-deep-blue" name="deep-blue" value="rgb(3,8,125)" />
        </Row>
      </Section>

      <Section title="Semantic surfaces & text">
        <Row>
          <Swatch className="bg-surface border-divider" name="surface" value="#FFFFFF" />
          <Swatch className="bg-card border-divider" name="card" value="#FFFFFF" />
          <Swatch className="bg-foreground" name="foreground" value="#000000" />
          <Swatch className="bg-foreground-muted" name="foreground-muted" value="#545454" />
          <Swatch className="bg-foreground-subtle" name="foreground-subtle" value="#A0A0A0" />
          <Swatch className="bg-divider" name="divider" value="#E1E1E1" />
          <Swatch className="bg-border-strong" name="border-strong" value="#CDCDCD" />
        </Row>
      </Section>

      <Section title="Glass / scrim">
        <Row>
          <Swatch className="bg-scrim-5" name="scrim-5" />
          <Swatch className="bg-scrim-10" name="scrim-10" />
          <Swatch className="bg-scrim-20" name="scrim-20" />
          <Swatch className="bg-scrim-40" name="scrim-40" />
          <Swatch className="bg-glass-22" name="glass-22" />
          <Swatch className="bg-glass-60" name="glass-60" />
          <Swatch className="bg-glass-72" name="glass-72" />
        </Row>
      </Section>

      <Section title="Event-type tints">
        <Row>
          <Swatch className="bg-event-conference" name="conference" />
          <Swatch className="bg-event-workshop" name="workshop" />
          <Swatch className="bg-event-networking" name="networking" />
          <Swatch className="bg-event-training" name="training" />
          <Swatch className="bg-event-open-day" name="open-day" />
        </Row>
      </Section>

      <Section title="Type ramp" description="Sizes track docs/design-system/tokens.md. Arabic line-heights bump automatically via :lang(ar) rule.">
        <div className="space-y-6">
          {TYPE_SAMPLES.map((t) => (
            <div key={t.className} className="border-t border-divider pt-4">
              <Label>{`${t.name} — ${t.meta}`}</Label>
              <p className={t.className}>The quick brown fox jumps over the lazy dog.</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Spacing scale" description="Tailwind 4 spacing (0.25rem unit). Used by every primitive.">
        <div className="space-y-3">
          {SPACING.map((s) => (
            <div key={s} className="flex items-center gap-4">
              <span className="w-12 text-ui-md text-foreground-subtle">{s}</span>
              <div className="bg-brand h-4" style={{ width: `${s * 4}px` }} />
              <span className="text-ui-sm text-foreground-subtle">{s * 4}px</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Radii">
        <Row>
          <div className="h-20 w-32 rounded-card bg-scrim-5 border border-divider flex items-center justify-center text-ui-md">rounded-card · 4</div>
          <div className="h-20 w-32 rounded-btn bg-scrim-5 border border-divider flex items-center justify-center text-ui-md">rounded-btn · 5</div>
          <div className="h-20 w-32 rounded-pill bg-scrim-5 border border-divider flex items-center justify-center text-ui-md">rounded-pill · 16</div>
          <div className="h-20 w-32 radius-flare-end bg-scrim-5 border border-divider flex items-center justify-center text-ui-md">flare-end</div>
        </Row>
      </Section>

      <Section title="Blur" description="Backdrop-filter blur tokens. Used for glass overlays.">
        <Row>
          {(['subtle', 'badge', 'section', 'overlay', 'heavy'] as const).map((name) => (
            <div key={name} className="relative h-24 w-32">
              <div className="absolute inset-0 bg-radial-brand" />
              <div className={`absolute inset-0 backdrop-blur-${name} bg-glass-22 flex items-center justify-center text-ui-md text-surface`}>
                {name}
              </div>
            </div>
          ))}
        </Row>
      </Section>

      <Section title="Shadow">
        <Row>
          <div className="h-20 w-32 bg-surface rounded-card shadow-card flex items-center justify-center text-ui-md border border-divider">card</div>
          <div className="h-20 w-32 bg-surface rounded-card shadow-card-hover flex items-center justify-center text-ui-md border border-divider">card-hover</div>
          <div className="h-20 w-32 bg-surface rounded-card shadow-brand-glow flex items-center justify-center text-ui-md border border-divider">brand-glow</div>
        </Row>
      </Section>

      <Section title="Motion" description="Animation tokens replace the per-page <style> tags. Reload to replay.">
        <div className="space-y-4">
          {(['fade-in', 'scan-h', 'scan-v', 'scan-left', 'scan-bottom', 'marquee'] as const).map((name) => (
            <div key={name} className="border border-divider rounded-card p-4">
              <Label>animate-{name}</Label>
              <div className="h-8 w-32 bg-brand rounded-btn animate-fade-in" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Gradients">
        <Row>
          <div className="h-20 w-48 bg-fade-h border border-divider rounded-card" />
          <div className="h-20 w-48 bg-fade-v border border-divider rounded-card" />
          <div className="h-20 w-48 bg-radial-brand border border-divider rounded-card" />
        </Row>
      </Section>
    </>
  );
}
