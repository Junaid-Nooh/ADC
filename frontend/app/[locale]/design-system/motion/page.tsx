import { Section, Row, Label } from '../_helpers';
import { EASING, DURATION, transitions, spring } from '@/lib/motion';

export default function MotionPage() {
  return (
    <>
      <Section
        title="Motion"
        description="All animations import from @/lib/motion. Never inline durations, easing curves, or transition objects in components."
      >
        <div className="bg-scrim-5 border border-divider rounded-card p-4 mb-8">
          <pre className="text-body-sm text-foreground-muted font-mono">{`import { transitions, spring, EASING, DURATION } from '@/lib/motion';`}</pre>
        </div>
      </Section>

      <Section title="Easing curves" description="Asymmetric: enters use EASING.out (natural deceleration), exits use EASING.in (fast dismissal).">
        <div className="overflow-x-auto">
          <table className="w-full text-body-sm">
            <thead>
              <tr className="border-b border-divider">
                <th className="text-start py-3 pe-6 text-foreground-muted font-medium">Name</th>
                <th className="text-start py-3 pe-6 text-foreground-muted font-medium">Cubic bezier</th>
                <th className="text-start py-3 pe-6 text-foreground-muted font-medium">Use case</th>
                <th className="text-start py-3 text-foreground-muted font-medium">Preview</th>
              </tr>
            </thead>
            <tbody>
              {([
                ['out',   JSON.stringify(EASING.out),   'Entrances, expanding elements — decelerates into place',  'bg-brand'],
                ['in',    JSON.stringify(EASING.in),    'Exits, dismissals — fast start, slow end',                'bg-foreground-subtle'],
                ['inOut', JSON.stringify(EASING.inOut), 'Tab indicators, positional shifts — smooth in both dirs', 'bg-foreground-muted'],
                ['apple', JSON.stringify(EASING.apple), 'Page-level hero transitions — extra spring feel',         'bg-brand/60'],
              ] as const).map(([name, curve, desc, color]) => (
                <tr key={name} className="border-b border-divider/50">
                  <td className="py-4 pe-6 font-mono text-foreground">{name}</td>
                  <td className="py-4 pe-6 font-mono text-foreground-muted text-ui-md">{curve}</td>
                  <td className="py-4 pe-6 text-foreground-muted">{desc}</td>
                  <td className="py-4">
                    <div className="h-1.5 w-32 bg-divider rounded-full overflow-hidden">
                      <div className={`h-full w-1/2 rounded-full ${color}`} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Duration tokens" description="Always reference by name — never write raw numbers like 0.3 or 300ms in a component.">
        <div className="overflow-x-auto">
          <table className="w-full text-body-sm">
            <thead>
              <tr className="border-b border-divider">
                <th className="text-start py-3 pe-6 text-foreground-muted font-medium">Name</th>
                <th className="text-start py-3 pe-6 text-foreground-muted font-medium">Seconds</th>
                <th className="text-start py-3 pe-6 text-foreground-muted font-medium">ms</th>
                <th className="text-start py-3 text-foreground-muted font-medium">Use case</th>
              </tr>
            </thead>
            <tbody>
              {([
                ['instant', DURATION.instant, 'Micro-feedback — hover colour fill, icon swap'],
                ['quick',   DURATION.quick,   'Icon crossfade, exit animations, tooltip dismiss'],
                ['base',    DURATION.base,    'Standard interactive feedback — toggles, checkbox'],
                ['medium',  DURATION.medium,  'Panel expand / reveal, image crossfade, modal enter'],
                ['slow',    DURATION.slow,    'Page-level transitions, hero exit, ambient drift'],
              ] as [string, number, string][]).map(([name, secs, desc]) => (
                <tr key={name} className="border-b border-divider/50">
                  <td className="py-4 pe-6 font-mono text-foreground">{name}</td>
                  <td className="py-4 pe-6 font-mono text-foreground-muted">{secs}s</td>
                  <td className="py-4 pe-6 font-mono text-foreground-muted">{secs * 1000}ms</td>
                  <td className="py-4 text-foreground-muted">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Transition presets" description="Pre-composed objects ready to pass as the transition prop. Pick the preset that matches the motion's role.">
        <div className="overflow-x-auto">
          <table className="w-full text-body-sm">
            <thead>
              <tr className="border-b border-divider">
                <th className="text-start py-3 pe-6 text-foreground-muted font-medium">Token</th>
                <th className="text-start py-3 pe-6 text-foreground-muted font-medium">Easing</th>
                <th className="text-start py-3 pe-6 text-foreground-muted font-medium">Duration</th>
                <th className="text-start py-3 text-foreground-muted font-medium">When to use</th>
              </tr>
            </thead>
            <tbody>
              {([
                ['transitions.hover', 'out',   '0.14s', 'Icon crossfade, colour fills, micro-feedback'],
                ['transitions.base',  'out',   '0.20s', 'Standard toggles, checkbox, small state change'],
                ['transitions.modal', 'out',   '0.28s', 'Panel enter, image reveal, accordion open, modal'],
                ['transitions.exit',  'in',    '0.14s', 'Accordion close, modal dismiss, tooltip out'],
                ['spring',            'spring','—',     'Tab indicator, drag-released reorder, badge pop'],
              ] as const).map(([token, ease, dur, desc]) => (
                <tr key={token} className="border-b border-divider/50">
                  <td className="py-4 pe-6 font-mono text-foreground">{token}</td>
                  <td className="py-4 pe-6 font-mono text-foreground-muted">{ease}</td>
                  <td className="py-4 pe-6 font-mono text-foreground-muted">{dur}</td>
                  <td className="py-4 text-foreground-muted">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 space-y-4">
          <Label>Usage pattern — accordion</Label>
          <div className="bg-scrim-5 border border-divider rounded-card p-4">
            <pre className="text-body-sm text-foreground-muted font-mono whitespace-pre-wrap">{`<motion.div
  initial={{ height: 0, opacity: 0 }}
  animate={{ height: 'auto', opacity: 1, transition: transitions.modal }}
  exit={{ height: 0, opacity: 0, transition: transitions.exit }}
/>`}</pre>
          </div>
          <Label>Usage pattern — image crossfade</Label>
          <div className="bg-scrim-5 border border-divider rounded-card p-4">
            <pre className="text-body-sm text-foreground-muted font-mono whitespace-pre-wrap">{`<AnimatePresence mode="wait">
  <motion.div
    key={activeIndex}
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1, transition: transitions.modal }}
    exit={{ opacity: 0, scale: 0.98, transition: transitions.exit }}
  />
</AnimatePresence>`}</pre>
          </div>
          <Label>Usage pattern — tab indicator (spring)</Label>
          <div className="bg-scrim-5 border border-divider rounded-card p-4">
            <pre className="text-body-sm text-foreground-muted font-mono whitespace-pre-wrap">{`<motion.div layoutId="tab-indicator" transition={spring} />`}</pre>
          </div>
        </div>
      </Section>

      <Section title="Rules" description="Non-negotiable constraints. Any violation warrants a PR comment.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <Label>Always</Label>
            <ul className="space-y-2 mt-3">
              {[
                'Import from @/lib/motion — never inline transitions',
                'Animate opacity + transform only (translate, scale, rotate)',
                'Use EASING.out for enters, EASING.in for exits',
                'Add useReducedMotion() guard in every animated component',
                'Use Framer Motion for all interactive animations',
                'height: 0 → auto is approved for accordions (Framer Motion ResizeObserver)',
                'Continuous loops use ease: "linear" + repeat: Infinity (documented exception)',
              ].map((rule) => (
                <li key={rule} className="flex items-start gap-3 text-body-sm text-foreground-muted">
                  <span className="text-brand mt-0.5 shrink-0">✓</span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Label>Never</Label>
            <ul className="space-y-2 mt-3">
              {[
                'Bounce or overshoot (spring stiffness < 300, damping < 20)',
                'Scale above 1.01 on hover/enter',
                'Animate width or height with raw CSS transitions',
                'Write CSS @keyframes for interactive animations',
                'Use animate-* utility classes for interactive animations',
                'Combine simultaneous conflicting transitions on the same element',
                'Animate background-color, border-color, box-shadow (use opacity overlay)',
              ].map((rule) => (
                <li key={rule} className="flex items-start gap-3 text-body-sm text-foreground-muted">
                  <span className="text-destructive mt-0.5 shrink-0">✗</span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
