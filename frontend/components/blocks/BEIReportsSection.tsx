import SectionHeader from "@/components/SectionHeader";
import Button from "@/components/Button";
import Badge from "@/components/Badge";
import TextLink from "@/components/TextLink";

export interface BEIReport {
  category: string;
  title: string;
  desc: string;
  ctaLabel: string;
  ctaHref: string;
}

interface BEIReportsSectionProps {
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  reports: BEIReport[];
}

export default function BEIReportsSection({
  eyebrow,
  title,
  body,
  ctaLabel,
  ctaHref,
  reports,
}: BEIReportsSectionProps) {
  return (
    <section className="page-x section-y-md bg-scrim-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: heading + CTA */}
        <div className="flex flex-col gap-8 lg:sticky lg:top-24">
          <SectionHeader eyebrow={eyebrow} title={title} body={body} size="lg" />
          <div>
            <Button variant="solid-dark" size="md" href={ctaHref}>
              {ctaLabel}
            </Button>
          </div>
        </div>

        {/* Right: report cards */}
        <div className="flex flex-col">
          {reports.map((report, i) => (
            <div
              key={i}
              className={`flex flex-col gap-4 py-8 ${
                i < reports.length - 1 ? "border-b border-divider" : ""
              }`}
            >
              <Badge variant="brand">{report.category}</Badge>
              <h3 className="text-display-2 text-foreground">{report.title}</h3>
              <p className="text-body-md text-foreground-muted">{report.desc}</p>
              <TextLink href={report.ctaHref} direction="end" size="sm">
                {report.ctaLabel}
              </TextLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
