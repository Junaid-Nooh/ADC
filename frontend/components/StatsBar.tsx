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
  dark: 'bg-black text-white',
  brand: 'bg-brand-blue text-white',
  light: 'bg-black/[0.03] border-y border-black/8 text-black',
};

const DIVIDER: Record<Variant, string> = {
  dark: 'divide-white/10',
  brand: 'divide-white/20',
  light: 'divide-black/10',
};

const LABEL_COLOR: Record<Variant, string> = {
  dark: 'text-white/40',
  brand: 'text-white/60',
  light: 'text-black/40',
};

const DESC_COLOR: Record<Variant, string> = {
  dark: 'text-white/40',
  brand: 'text-white/60',
  light: 'text-black/40',
};

export default function StatsBar({ stats, variant = 'dark' }: StatsBarProps) {
  return (
    <section className={`relative page-x py-16 ${BG[variant]}`}>
      <div className={`grid grid-cols-2 md:grid-cols-4 divide-x ${DIVIDER[variant]}`}>
        {stats.map((stat, i) => (
          <div key={i} className="px-8 first:ps-0 last:pe-0">
            <p className={`text-[12px] uppercase tracking-widest ${LABEL_COLOR[variant]} mb-2`}>{stat.label}</p>
            <p className="text-[42px] font-medium leading-tight whitespace-pre-line">{stat.value}</p>
            {stat.desc && (
              <p className={`text-[13px] ${DESC_COLOR[variant]} mt-1`}>{stat.desc}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
