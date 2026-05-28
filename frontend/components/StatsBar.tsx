type Variant = 'dark' | 'brand' | 'light';

interface Stat {
  label: string;
  value: string;
  desc?: string;
}

interface StatsBarProps {
  stats: Stat[];
  variant?: Variant;
}

const BG: Record<Variant, string> = {
  dark: 'bg-foreground text-surface',
  brand: 'bg-brand text-surface',
  light: 'bg-scrim-5 border-y border-divider text-foreground',
};

const DIVIDER: Record<Variant, string> = {
  dark: 'divide-surface/10',
  brand: 'divide-surface/20',
  light: 'divide-divider',
};

const LABEL: Record<Variant, string> = {
  dark: 'text-surface/40',
  brand: 'text-surface/60',
  light: 'text-foreground-subtle',
};

const DESC: Record<Variant, string> = {
  dark: 'text-surface/40',
  brand: 'text-surface/60',
  light: 'text-foreground-subtle',
};

export default function StatsBar({ stats, variant = 'dark' }: StatsBarProps) {
  return (
    <section className={`relative page-x py-16 ${BG[variant]}`}>
      <div className={`grid grid-cols-2 md:grid-cols-4 divide-x ${DIVIDER[variant]}`}>
        {stats.map((stat, i) => (
          <div key={i} className="px-8 first:ps-0 last:pe-0">
            <p className={`text-ui-md uppercase tracking-widest ${LABEL[variant]} mb-2`}>{stat.label}</p>
            <p className="text-display-1 font-medium whitespace-pre-line">{stat.value}</p>
            {stat.desc && <p className={`text-body-sm ${DESC[variant]} mt-1`}>{stat.desc}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
