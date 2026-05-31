import Badge from '../Badge';

type EventType = 'conference' | 'workshop' | 'networking' | 'training' | 'open-day';

interface CalendarEvent {
  id: string;
  date: string; // ISO YYYY-MM-DD
  title: string;
  type: EventType;
}

interface CalendarGridProps {
  events: CalendarEvent[];
  year: number;
  month: number; // 1-12
  dayLabels: string[]; // length 7, e.g. ['Mon', 'Tue', ...]
  monthLabel: string; // localized "March 2026"
}

function daysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate();
}

function firstWeekdayOffset(year: number, month: number) {
  return (new Date(year, month - 1, 1).getDay() + 6) % 7; // Monday=0
}

export default function CalendarGrid({
  events,
  year,
  month,
  dayLabels,
  monthLabel,
}: CalendarGridProps) {
  const total = daysInMonth(year, month);
  const offset = firstWeekdayOffset(year, month);
  const cells: ({ day: number; date: string } | null)[] = Array.from(
    { length: offset },
    () => null,
  );
  for (let d = 1; d <= total; d++) {
    const mm = String(month).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    cells.push({ day: d, date: `${year}-${mm}-${dd}` });
  }

  const eventsByDate = events.reduce<Record<string, CalendarEvent[]>>((acc, ev) => {
    (acc[ev.date] ||= []).push(ev);
    return acc;
  }, {});

  return (
    <section className="page-x section-y-md" aria-label={monthLabel}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-display-3 font-medium">{monthLabel}</h3>
      </div>
      <div className="grid grid-cols-7 gap-px bg-divider rounded-card overflow-hidden border border-divider">
        {dayLabels.map((label) => (
          <div
            key={label}
            className="bg-scrim-5 text-ui-sm uppercase tracking-widest text-foreground-subtle p-3 text-center"
          >
            {label}
          </div>
        ))}
        {cells.map((cell, i) => (
          <div
            key={i}
            className="bg-surface min-h-[110px] p-2 flex flex-col gap-1"
          >
            {cell && (
              <>
                <span className="text-body-sm text-foreground-muted">{cell.day}</span>
                <div className="flex flex-col gap-1">
                  {(eventsByDate[cell.date] ?? []).map((ev) => (
                    <Badge key={ev.id} variant="event-type" eventType={ev.type}>
                      {ev.title}
                    </Badge>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
