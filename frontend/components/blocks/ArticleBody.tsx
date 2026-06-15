import Image from 'next/image';
import FadeUp from '@/components/primitives/FadeUp';
import TextLink from '@/components/TextLink';

interface ArticleBodyProps {
  /** Kicker above the body, e.g. "Press Release · 20 May 2025". */
  kicker?: string;
  /** Lead paragraph, set larger than body prose. */
  standfirst?: string;
  byline?: string;
  image?: string;
  imageAlt?: string;
  /** Body prose, one entry per paragraph. */
  paragraphs: string[];
  /** Optional pull-quote, surfaced after the first paragraph. */
  pullQuote?: string;
  /**
   * Quiet share row beneath the byline — a label + text links (no buttons).
   * `items[].network` is the display label (e.g. "LinkedIn"); `href` the share URL.
   */
  share?: { label: string; items: { network: string; href: string }[] };
  /**
   * `measure` (default) = self-contained article: own `page-x section-y-md`, image
   * and prose centred on a constrained reading measure. `flush` = fill the parent
   * column (e.g. inside a detail-page grid) — the parent owns padding and width.
   */
  layout?: 'measure' | 'flush';
  className?: string;
}

/**
 * Article body — the typographic long-form treatment for a news article or event
 * recap detail page. A wide lead image over a constrained reading measure
 * (`max-w-prose`, ~65ch) so prose never sprawls, with a kicker, larger standfirst,
 * byline, body paragraphs and an optional brand-edged pull-quote. The antidote to
 * an unstyled content dump on the pages people actually land on from search.
 *
 * Token-only type classes, RTL-safe (logical `border-s`), calm single `FadeUp`
 * reveals (reduced-motion guarded inside the primitive). The page hero carries the
 * title; this renders everything beneath it.
 */
export default function ArticleBody({
  kicker,
  standfirst,
  byline,
  image,
  imageAlt,
  paragraphs,
  pullQuote,
  share,
  layout = 'measure',
  className = '',
}: ArticleBodyProps) {
  const [first, ...rest] = paragraphs;
  const flush = layout === 'flush';
  const outerClass = flush ? className : `page-x section-y-md ${className}`.trim();
  const imageClass = flush ? 'mb-12' : 'mx-auto mb-12 max-w-5xl';
  const proseClass = flush ? 'flex flex-col gap-6' : 'mx-auto flex max-w-prose flex-col gap-6';

  return (
    <article className={outerClass}>
      {image && (
        <FadeUp className={imageClass}>
          <div className="relative aspect-[16/9] overflow-hidden rounded-media">
            <Image
              src={image}
              alt={imageAlt || ''}
              fill
              priority
              sizes="(min-width: 1024px) 64rem, 100vw"
              className="object-cover object-center"
            />
          </div>
        </FadeUp>
      )}

      <FadeUp className={proseClass}>
        {kicker && <p className="text-body-md font-light text-brand">{kicker}</p>}
        {standfirst && (
          <p className="text-body-lg font-light leading-relaxed text-foreground">{standfirst}</p>
        )}
        {byline && <p className="text-body-sm text-foreground-subtle">{byline}</p>}

        {share && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-body-sm text-foreground-subtle">{share.label}</span>
            {share.items.map((s) => (
              <TextLink key={s.network} href={s.href} size="sm" direction="northeast">
                {s.network}
              </TextLink>
            ))}
          </div>
        )}

        {first && <p className="text-body-md leading-relaxed text-foreground-muted">{first}</p>}

        {pullQuote && (
          <blockquote className="border-s-2 border-brand ps-6 text-display-3 font-light leading-snug text-foreground">
            {pullQuote}
          </blockquote>
        )}

        {rest.map((para, i) => (
          <p key={i} className="text-body-md leading-relaxed text-foreground-muted">{para}</p>
        ))}
      </FadeUp>
    </article>
  );
}
