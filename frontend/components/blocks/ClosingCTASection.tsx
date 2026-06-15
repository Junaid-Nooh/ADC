import Button from '../Button';
import TextLink from '../TextLink';
import SectionHeader from '../SectionHeader';
import IconStar from '../IconStar';
import AsymmetricImageGrid from './AsymmetricImageGrid';

/** Reused atmospheric trio — override per page; see HUMAN-TASKS for bespoke imagery. */
const DEFAULT_IMAGES: [string, string, string] = [
  '/images/arbitratead-about-left.png',
  '/images/arbitrateAD/arbitrate-about-2.png',
  '/images/arbitratead-process-01.png',
];

export interface ClosingCTASectionProps {
  eyebrow?: string;
  title: string;
  /** Required standfirst — a closing CTA always pairs its title with a line of copy. */
  body: string;
  /** Optional second standfirst paragraph, rendered directly under `body`. */
  body2?: string;
  /** Small label above the checklist (e.g. "What partnership delivers"). */
  checklistTitle?: string;
  /** Star-bulleted supporting points, rendered between the copy and the CTAs. */
  checklist?: string[];
  primaryCta?: { label: string; href?: string };
  secondaryCta?: { label: string; href?: string };
  /** Three-image collage. Defaults to a reused atmospheric trio. */
  images?: [string, string, string];
  imageAlts?: [string, string, string];
}

/**
 * Canonical closing CTA — an editorial image-collage + heading + buttons.
 * Replaces the flat-block `CTABanner` (dark) as the standard end-of-page CTA:
 * separation comes from imagery and composition, not a full-bleed colour slab.
 * `z-[20] bg-surface` paints over the global line track per the depth rule.
 */
export default function ClosingCTASection({
  eyebrow,
  title,
  body,
  body2,
  checklistTitle,
  checklist,
  primaryCta,
  secondaryCta,
  images = DEFAULT_IMAGES,
  imageAlts,
}: ClosingCTASectionProps) {
  return (
    <section className="relative z-[20] bg-surface page-x section-y-lg">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <AsymmetricImageGrid images={images} alts={imageAlts} />

        <div className="flex flex-col gap-8">
          <div>
            <SectionHeader eyebrow={eyebrow} title={title} body={body} size="xl" />
            {body2 && (
              <p className="text-body-lg font-light text-foreground-muted mt-4">{body2}</p>
            )}
          </div>

          {checklist && checklist.length > 0 && (
            <div>
              {checklistTitle && (
                <h3 className="text-body-md font-medium mb-4">{checklistTitle}</h3>
              )}
              <ul className="flex flex-col gap-4" aria-label={checklistTitle}>
                {checklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <IconStar size={12} className="shrink-0 mt-1 text-brand" />
                    <span className="text-body-md text-foreground-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="flex items-center gap-4 flex-wrap">
              {primaryCta && (
                <Button variant="outline-dark" size="sm" href={primaryCta.href}>
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <TextLink href={secondaryCta.href} size="sm" direction="end">
                  {secondaryCta.label}
                </TextLink>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
