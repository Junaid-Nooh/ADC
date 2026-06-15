'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { transitions } from '@/lib/motion';
import IconArrow from '@/components/IconArrow';
import Button from '@/components/Button';
import SectionHeader from '../SectionHeader';
import FilterBar, { deriveFacets, useFacetFilter } from './FilterBar';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemV = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

// Varied aspect ratios cycle by position → true masonry stagger. Literal strings for JIT.
const ASPECTS = ['aspect-[4/5]', 'aspect-[3/2]', 'aspect-[3/4]', 'aspect-[1/1]'] as const;
const COL_OFFSET = ['', 'mt-16', 'mt-8'] as const;

export interface MediaGalleryItem {
  src: string;
  alt: string;
  /** Short caption shown on hover and in the lightbox. */
  caption?: string;
  /** Date/context line, shown beneath the caption. */
  date?: string;
  /** Facet values for the live filter (facetId → values). */
  facets?: Record<string, string[]>;
}

interface MediaGalleryProps {
  items: MediaGalleryItem[];
  header?: { eyebrow?: string; title: string; body?: string; cta?: { label: string; href: string } };
  /** Required, translated aria labels for the lightbox controls. */
  prevAriaLabel: string;
  nextAriaLabel: string;
  closeAriaLabel: string;
  /** Sit on the barely-tinted band (hub preview rhythm). Default false. */
  tinted?: boolean;
  /** Live in-column filter facets (e.g. event type); options derive from item facets. */
  facetDefs?: { id: string; label: string }[];
  /** Localized "All" reset label (required when facetDefs is set). */
  allLabel?: string;
  className?: string;
}

// ── Resize-aware masonry column count (full-width: 3-up at lg) ──────────────────
function useColumnCount() {
  const [count, setCount] = useState(1);
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)');
    const mid = window.matchMedia('(min-width: 640px)');
    const update = () => setCount(wide.matches ? 3 : mid.matches ? 2 : 1);
    update();
    wide.addEventListener('change', update);
    mid.addEventListener('change', update);
    return () => {
      wide.removeEventListener('change', update);
      mid.removeEventListener('change', update);
    };
  }, []);
  return count;
}

// ── Lightbox overlay ───────────────────────────────────────────────────────────
function Lightbox({
  items,
  index,
  onClose,
  onPrev,
  onNext,
  prevAriaLabel,
  nextAriaLabel,
  closeAriaLabel,
}: {
  items: MediaGalleryItem[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  prevAriaLabel: string;
  nextAriaLabel: string;
  closeAriaLabel: string;
}) {
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const atStart = index === 0;
  const atEnd = index === items.length - 1;

  // Move focus into the dialog on open; lock body scroll for the duration.
  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && !atStart) onPrev();
      else if (e.key === 'ArrowRight' && !atEnd) onNext();
    },
    [onClose, onPrev, onNext, atStart, atEnd],
  );

  const navBtn =
    'flex h-12 w-12 items-center justify-center rounded-full bg-glass-22 text-surface backdrop-blur-md transition-colors hover:bg-surface/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface disabled:pointer-events-none disabled:opacity-30';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption || item.alt}
      className="fixed inset-0 z-[100] flex flex-col bg-scrim-90"
      onClick={onClose}
      onKeyDown={onKeyDown}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: reduced ? { duration: 0 } : transitions.modal }}
      exit={{ opacity: 0, transition: reduced ? { duration: 0 } : transitions.exit }}
    >
      {/* Top bar — close */}
      <div className="flex justify-end p-4 sm:p-6">
        <button ref={closeRef} type="button" aria-label={closeAriaLabel} onClick={onClose} className={navBtn}>
          <X size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      {/* Stage — stop propagation so clicks on the image don't close */}
      <div
        className="relative flex flex-1 items-center justify-center px-4 sm:px-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label={prevAriaLabel}
          onClick={onPrev}
          disabled={atStart}
          className={`absolute start-2 sm:start-6 z-10 ${navBtn}`}
        >
          <IconArrow direction="start" size={16} />
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className="relative h-full max-h-[75vh] w-full max-w-5xl"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1, transition: reduced ? { duration: 0 } : transitions.modal }}
            exit={{ opacity: 0, scale: 0.98, transition: reduced ? { duration: 0 } : transitions.exit }}
          >
            <Image src={item.src} alt={item.alt} fill className="object-contain" sizes="90vw" priority />
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          aria-label={nextAriaLabel}
          onClick={onNext}
          disabled={atEnd}
          className={`absolute end-2 sm:end-6 z-10 ${navBtn}`}
        >
          <IconArrow direction="end" size={16} />
        </button>
      </div>

      {/* Caption */}
      <div className="px-4 pb-8 pt-4 text-center sm:px-12" onClick={(e) => e.stopPropagation()}>
        {item.caption && <p className="text-body-lg text-surface">{item.caption}</p>}
        {item.date && <p className="mt-1 text-body-sm text-surface/60">{item.date}</p>}
        <p className="mt-3 text-body-sm text-surface/40">
          {index + 1} / {items.length}
        </p>
      </div>
    </motion.div>
  );
}

// ── Single thumbnail ─────────────────────────────────────────────────────────────
function Thumb({ item, aspect, onOpen }: { item: MediaGalleryItem; aspect: string; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block w-full overflow-hidden rounded-media focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
    >
      <div className={`relative ${aspect}`}>
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {/* Hover caption — gradient scrim from the foot; category sits above the title */}
        {(item.caption || item.date) && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-scrim-70 via-scrim-40 to-transparent p-4 pt-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            {item.date && <p className="text-body-sm font-light text-surface/75 mb-1">{item.date}</p>}
            {item.caption && <p className="text-body-lg font-semibold leading-snug text-surface">{item.caption}</p>}
          </div>
        )}
      </div>
    </button>
  );
}

/**
 * Editorial photo gallery — a full-width masonry of real photography with hover
 * captions, opening into an accessible lightbox (keyboard nav, focus management,
 * body-scroll lock, RTL-flipped arrows, reduced-motion guarded). The first reach for
 * any image archive (event recaps, milestones). Token-only; varied aspect ratios and
 * staggered column offsets give a true masonry stagger rather than a flush grid.
 */
export default function MediaGallery({
  items,
  header,
  prevAriaLabel,
  nextAriaLabel,
  closeAriaLabel,
  tinted = false,
  facetDefs,
  allLabel,
  className = '',
}: MediaGalleryProps) {
  const reduced = useReducedMotion();
  const colCount = useColumnCount();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // Remember the trigger so focus returns to it when the lightbox closes.
  const triggerRef = useRef<HTMLElement | null>(null);

  // Live filtering — `display` is the filtered set the masonry + lightbox operate on.
  const { active, toggle, clear, filtered } = useFacetFilter(items);
  const facets = facetDefs ? deriveFacets(items, facetDefs) : [];
  const display = facets.length > 0 ? filtered : items;

  const open = useCallback((i: number) => {
    triggerRef.current = document.activeElement as HTMLElement;
    setOpenIndex(i);
  }, []);
  const close = useCallback(() => {
    setOpenIndex(null);
    triggerRef.current?.focus?.();
  }, []);
  const prev = useCallback(() => setOpenIndex((i) => (i === null ? i : Math.max(0, i - 1))), []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : Math.min(display.length - 1, i + 1))),
    [display.length],
  );

  const withAspect = display.map((item, i) => ({ item, aspect: ASPECTS[i % ASPECTS.length], i }));
  const perColumn = Math.ceil(withAspect.length / colCount);
  const columns = Array.from({ length: colCount }, (_, c) => withAspect.slice(c * perColumn, (c + 1) * perColumn));

  return (
    <section className={`page-x section-y-md ${tinted ? 'bg-surface-muted' : ''} ${className}`.trim()}>
      {header &&
        (header.cta ? (
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionHeader size="xl" eyebrow={header.eyebrow} title={header.title} body={header.body} />
            <Button variant="outline-dark" size="sm" href={header.cta.href} className="shrink-0">
              {header.cta.label}
              <IconArrow direction="end" size={12} />
            </Button>
          </div>
        ) : (
          <SectionHeader size="xl" eyebrow={header.eyebrow} title={header.title} body={header.body} className="mb-12" />
        ))}

      {facets.length > 0 && allLabel && (
        <FilterBar facets={facets} active={active} onToggle={toggle} onClear={clear} allLabel={allLabel} className="mb-12" />
      )}

      <div className="flex items-start gap-6">
        {columns.map((columnItems, c) => (
          <motion.div
            key={c}
            className={`flex flex-1 flex-col gap-6 ${colCount === 3 ? COL_OFFSET[c] : ''}`.trim()}
            variants={listV}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            {columnItems.map(({ item, aspect, i }) => (
              <motion.div key={i} variants={reduced ? {} : itemV}>
                <Thumb item={item} aspect={aspect} onOpen={() => open(i)} />
              </motion.div>
            ))}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && openIndex < display.length && (
          <Lightbox
            items={display}
            index={openIndex}
            onClose={close}
            onPrev={prev}
            onNext={next}
            prevAriaLabel={prevAriaLabel}
            nextAriaLabel={nextAriaLabel}
            closeAriaLabel={closeAriaLabel}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
