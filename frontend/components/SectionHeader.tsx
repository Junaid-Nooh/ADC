interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  body?: string;
  className?: string;
  light?: boolean;
}

export default function SectionHeader({ eyebrow, title, body, className = '', light = false }: SectionHeaderProps) {
  const textColor = light ? 'text-white' : 'text-black';
  const eyebrowColor = light ? 'text-white/50' : 'text-black/40';
  const bodyColor = light ? 'text-white/60' : 'text-black/55';

  return (
    <div className={className}>
      {eyebrow && (
        <p className={`text-[13px] uppercase tracking-[.14em] ${eyebrowColor} mb-3`}>{eyebrow}</p>
      )}
      <h2 className={`text-[48px] font-medium leading-[1.1] ${textColor}`}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {body && (
        <p className={`text-[18px] font-light ${bodyColor} leading-relaxed mt-4`}>{body}</p>
      )}
    </div>
  );
}
