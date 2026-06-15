import { Calendar, Clock, MapPin } from 'lucide-react';
import type { ReactNode } from 'react';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';

interface MetaRow {
  icon: ReactNode;
  label: string;
  value: string;
}

interface EventDetailMetaProps {
  /** `upcoming` leads with date + register; `past` swaps to a concluded status + recap link. */
  variant?: 'upcoming' | 'past';
  title: string;
  /** Localized labels for the meta rows (assistive + visible). */
  dateLabel: string;
  timeLabel?: string;
  venueLabel: string;
  date: string;
  time?: string;
  venue: string;
  /** Upcoming-only. */
  registerLabel?: string;
  registerHref?: string;
  calendarLabel?: string;
  calendarHref?: string;
  /** Past-only. */
  statusLabel?: string;
  recapLabel?: string;
  recapHref?: string;
  className?: string;
}

/**
 * Event detail rail — the calm raised panel beside an event recap/registration.
 * Same family, two emphases: `upcoming` leads with date + a primary register
 * button (add-to-calendar as a secondary text link); `past` reframes to a quiet
 * "concluded" status with a recap/gallery link, since a register CTA on a finished
 * event is a content-honesty defect. Surface lift via `bg-surface-raised shadow-card`
 * (no hairline edge). Token-only, RTL-safe, server-renderable.
 */
export default function EventDetailMeta({
  variant = 'upcoming',
  title,
  dateLabel,
  timeLabel,
  venueLabel,
  date,
  time,
  venue,
  registerLabel,
  registerHref,
  calendarLabel,
  calendarHref,
  statusLabel,
  recapLabel,
  recapHref,
  className = '',
}: EventDetailMetaProps) {
  const iconClass = 'text-brand shrink-0';
  const rows: MetaRow[] = [
    { icon: <Calendar size={18} strokeWidth={1.5} className={iconClass} />, label: dateLabel, value: date },
    ...(time && timeLabel ? [{ icon: <Clock size={18} strokeWidth={1.5} className={iconClass} />, label: timeLabel, value: time }] : []),
    { icon: <MapPin size={18} strokeWidth={1.5} className={iconClass} />, label: venueLabel, value: venue },
  ];

  return (
    <aside className={`flex flex-col gap-6 rounded-card bg-surface-raised p-8 shadow-card ${className}`.trim()}>
      <h2 className="text-heading-1 text-foreground">{title}</h2>

      <dl className="flex flex-col gap-5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-start gap-3">
            <span aria-hidden="true" className="mt-1">{row.icon}</span>
            <div className="flex flex-col gap-0.5">
              <dt className="text-body-sm text-foreground-subtle">{row.label}</dt>
              <dd className="text-body-md text-foreground">{row.value}</dd>
            </div>
          </div>
        ))}
      </dl>

      {variant === 'upcoming' ? (
        <div className="flex flex-col items-start gap-4">
          {registerLabel && registerHref && (
            <Button variant="brand" size="md" href={registerHref} className="w-full">
              {registerLabel}
            </Button>
          )}
          {calendarLabel && calendarHref && (
            <TextLink href={calendarHref} size="sm" direction="end">{calendarLabel}</TextLink>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-start gap-4">
          {statusLabel && <p className="text-body-sm text-foreground-subtle">{statusLabel}</p>}
          {recapLabel && recapHref && (
            <TextLink href={recapHref} size="sm" direction="end">{recapLabel}</TextLink>
          )}
        </div>
      )}
    </aside>
  );
}
