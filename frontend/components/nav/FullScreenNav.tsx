"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { transitions, STAGGER, STAGGER_DELAY } from "@/lib/motion";
import { useTranslations } from "next-intl";
import IconArrow from "@/components/IconArrow";
import { buildNavConfig, NavSection, NavPanelItem } from "./nav.config";

// ---------------------------------------------------------------------------
// Focus trap — one focusable group for the whole overlay
// ---------------------------------------------------------------------------

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

function useFocusTrap(ref: React.RefObject<HTMLDivElement | null>, active: boolean, drillLevel: number) {
  // Focus the first element only when the overlay opens — not on every drill change.
  // Re-querying focusables on drillLevel keeps the Tab-wrap current as columns mount/unmount.
  useEffect(() => {
    if (!active || !ref.current) return;
    ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)[0]?.focus();
  }, [active, ref]);

  useEffect(() => {
    if (!active || !ref.current) return;
    const el = ref.current;
    const getFocusable = () => Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE));
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusable = getFocusable();
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last?.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    el.addEventListener("keydown", trap);
    return () => el.removeEventListener("keydown", trap);
  }, [active, ref, drillLevel]);
}

// ---------------------------------------------------------------------------
// Inline icons
// ---------------------------------------------------------------------------

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 13L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Section list stagger — fires once on overlay mount; no per-item exit needed
// ---------------------------------------------------------------------------

const sectionsListV = {
  hidden: {},
  visible: { transition: { staggerChildren: STAGGER.nav, delayChildren: STAGGER_DELAY.enter } },
  exit:   { transition: { staggerChildren: STAGGER.navExit, staggerDirection: -1 } },
};

const sectionItemV = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0,   transition: transitions.modal },
  exit:    { opacity: 0, y: -12, transition: transitions.navItemExit },
};

// ---------------------------------------------------------------------------
// Col 2 — section panel content
// ---------------------------------------------------------------------------

interface PanelColProps {
  section: NavSection;
  activeItemIndex: number | null;
  onHubClick: (index: number) => void;
  onClose: () => void;
  t: ReturnType<typeof useTranslations>;
}

function PanelCol({ section, activeItemIndex, onHubClick, onClose, t }: PanelColProps) {
  const focusCls = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-nav-overlay rounded-sm";

  return (
    <div className="flex flex-col">
      {section.items.map((item, index) => {
        const isHub = item.nodeType === "Hub";
        const hasDeep = isHub && !!item.deepItems?.length;
        const isActive = activeItemIndex === index;
        const label = t(item.labelKey as Parameters<typeof t>[0]);

        // ── Hub with deep children → circled arrow button, opens Col 3 ──────
        if (hasDeep) {
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onHubClick(index)}
              aria-expanded={isActive}
              className={`group text-start py-4 border-b border-surface/10 last:border-0 ${focusCls}`}
            >
              <span className={`flex items-center gap-3 text-heading-1 font-semibold transition-colors ${
                isActive ? "text-surface" : "text-surface/60 group-hover:text-surface"
              }`}>
                {label}
                <span className={`flex items-center justify-center w-6 h-6 rounded-full border transition-colors shrink-0 ${
                  isActive
                    ? "border-surface bg-surface/15"
                    : "border-surface/30 group-hover:border-surface/60"
                }`}>
                  <IconArrow direction="end" size={9} />
                </span>
              </span>
              {item.blurbKey && (
                <p className="mt-1 text-body-sm text-surface/40 leading-relaxed max-w-[34ch]">
                  {t(item.blurbKey as Parameters<typeof t>[0])}
                </p>
              )}
            </button>
          );
        }

        // ── Hub without deep children → plain arrow link, navigates directly ─
        if (isHub) {
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={onClose}
              className={`group text-start py-4 border-b border-surface/10 last:border-0 ${focusCls}`}
            >
              <span className="flex items-center gap-2 text-heading-1 font-semibold text-surface/60 group-hover:text-surface transition-colors">
                {label}
                <IconArrow direction="end" size={12} />
              </span>
              {item.blurbKey && (
                <p className="mt-1 text-body-sm text-surface/40 leading-relaxed max-w-[34ch]">
                  {t(item.blurbKey as Parameters<typeof t>[0])}
                </p>
              )}
            </Link>
          );
        }

        // ── Page → same heading treatment as a Hub link ──────────────────────
        return (
          <Link
            key={item.id}
            href={item.href}
            onClick={onClose}
            className={`group text-start py-4 border-b border-surface/10 last:border-0 ${focusCls}`}
          >
            <span className="flex items-center gap-2 text-heading-1 font-semibold text-surface/60 group-hover:text-surface transition-colors">
              {label}
              <IconArrow direction="end" size={12} />
            </span>
            {item.blurbKey && (
              <p className="mt-1 text-body-sm text-surface/40 leading-relaxed max-w-[34ch]">
                {t(item.blurbKey as Parameters<typeof t>[0])}
              </p>
            )}
          </Link>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Col 3 — deep children
// ---------------------------------------------------------------------------

interface DeepColProps {
  activeItem: NavPanelItem | null;
  onClose: () => void;
  t: ReturnType<typeof useTranslations>;
}

function DeepCol({ activeItem, onClose, t }: DeepColProps) {
  if (!activeItem || activeItem.nodeType !== "Hub") {
    return null;
  }

  return (
    <div className="flex flex-col">
      {/* Hub overview link — navigates to the hub landing page */}
      <Link
        href={activeItem.href}
        onClick={onClose}
        className="group flex items-center justify-between gap-3 pb-4 mb-2 border-b border-surface/10 text-heading-1 font-semibold text-surface hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-nav-overlay rounded-sm"
      >
        {t(activeItem.labelKey as Parameters<typeof t>[0])}
        <IconArrow direction="end" size={12} className="shrink-0 text-brand" />
      </Link>
      {(!activeItem.deepItems || activeItem.deepItems.length === 0) ? (
        <p className="text-body-sm text-surface/35 italic">{t("deepEmpty" as Parameters<typeof t>[0])}</p>
      ) : (
        <div className="flex flex-col divide-y divide-surface/10">
          {activeItem.deepItems.map((deep) => (
            <Link
              key={deep.href}
              href={deep.href}
              onClick={onClose}
              className="py-3 text-body-sm text-surface/60 hover:text-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-nav-overlay rounded-sm block"
            >
              {t(deep.labelKey as Parameters<typeof t>[0])}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// FullScreenNav
// ---------------------------------------------------------------------------

export interface FullScreenNavProps {
  open: boolean;
  onClose: () => void;
  locale: string;
  altHref: string;
  isCondensed: boolean;
  menuTriggerRef: React.RefObject<HTMLButtonElement | null>;
}

export default function FullScreenNav({
  open,
  onClose,
  locale,
  altHref,
  isCondensed,
  menuTriggerRef,
}: FullScreenNavProps) {
  const t = useTranslations("nav");
  const reduced = useReducedMotion();
  const p = (path: string) => `/${locale}${path}`;

  const config = useMemo(() => buildNavConfig(locale), [locale]);
  const { sections, quickLinks } = config;

  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);
  const [drillLevel, setDrillLevel] = useState<0 | 1 | 2>(0);

  const overlayRef = useRef<HTMLDivElement>(null);
  useFocusTrap(overlayRef, open, drillLevel);

  // On open: auto-select first section on desktop; reset on close
  useEffect(() => {
    if (!open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-directional prop→state sync, no cycle risk
      setActiveSectionId(null);
      setActiveItemIndex(null);
      setDrillLevel(0);
      return;
    }
    if (typeof window !== "undefined" && window.innerWidth >= 1240) {
      setActiveSectionId(sections[0]?.id ?? null);
    }
  }, [open, sections]);

  // Body scroll lock — useLayoutEffect fires synchronously before paint so the
  // scrollbar disappears and the CSS variable is set in the same frame, preventing
  // the 1-frame horizontal shift on the fixed header.
  useLayoutEffect(() => {
    if (!open) return;
    const scrollW = window.innerWidth - document.documentElement.clientWidth;
    if (scrollW > 0) {
      document.documentElement.style.setProperty('--nav-scrollbar-w', `${scrollW}px`);
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.removeProperty('--nav-scrollbar-w');
    };
  }, [open]);

  // Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        menuTriggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose, menuTriggerRef]);

  const activeSection = sections.find((s) => s.id === activeSectionId) ?? null;
  const activeItem = activeSection && activeItemIndex !== null ? activeSection.items[activeItemIndex] ?? null : null;
  const hasDeepContent = activeItem?.nodeType === "Hub" && (activeItem.deepItems?.length ?? 0) > 0;

  const handleSectionClick = useCallback((id: string) => {
    setActiveSectionId(id);
    setActiveItemIndex(null);
    setDrillLevel(1);
  }, []);

  const handleHubClick = useCallback((index: number) => {
    setActiveItemIndex(index);
    setDrillLevel(2);
  }, []);

  // Matches the underline sweep direction: grows from start → end (left in LTR, right in AR)
  const panelX = locale === 'ar' ? 16 : -16;

  const overlayCluterItemCls = "text-surface/60 hover:text-surface transition-colors text-body-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm min-h-[44px] flex items-center";

  return (
    <motion.div
      ref={overlayRef}
      id="fullscreen-nav"
      role="dialog"
      aria-modal="true"
      aria-label={t("overlayAriaLabel" as Parameters<typeof t>[0])}
      initial={reduced ? false : { opacity: 0, y: '-100%' }}
      animate={{ opacity: 1, y: 0, transition: reduced ? { duration: 0 } : transitions.navSlide }}
      exit={{ opacity: 0, y: "-100%", transition: reduced ? { duration: 0 } : transitions.navSlideExit }}
      className="fixed inset-0 z-[100] bg-nav-overlay text-surface flex flex-col overflow-hidden"
    >
      {/* Contextual background image — crossfades per active section */}
      <AnimatePresence mode="sync">
        {activeSection?.imageSrc && (
          <motion.div
            key={activeSection.id}
            className="absolute inset-0 pointer-events-none z-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: reduced ? { duration: 0 } : transitions.modal }}
            exit={{ opacity: 0, transition: reduced ? { duration: 0 } : transitions.dissolve }}
          >
            <Image src={activeSection.imageSrc} alt="" fill className="object-cover opacity-[0.18]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ----------------------------------------------------------------
          Top bar — logo + [condensed cluster] + close
          ---------------------------------------------------------------- */}
      <div className="relative page-x h-16 flex items-center justify-between shrink-0 border-b border-surface/10">
        <Link
          href={`/${locale}`}
          onClick={onClose}
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
        >
          <Image
            src="/svg/logo.svg"
            alt="ADCCI"
            width={160}
            height={40}
            className="h-9 w-auto brightness-0 invert"
            priority={false}
          />
        </Link>

        {/* Utility cluster — only shown when header is condensed (cluster not visible in bar) */}
        {isCondensed && (
          <nav aria-label={t("primaryNavAriaLabel")} className="hidden nav-cluster:flex items-center gap-4">
            <Link href={altHref} hrefLang={locale === "en" ? "ar" : "en"} className={overlayCluterItemCls}>
              {t("language")}
            </Link>
            <span aria-hidden="true" className="w-px h-3.5 bg-surface/10" />
            <Link href={p("/search")} className={`${overlayCluterItemCls} gap-1.5`}>
              <SearchIcon />
              {t("searchAriaLabel")}
            </Link>
            <span aria-hidden="true" className="w-px h-3.5 bg-surface/10" />
            <Link href={p("/find-businesses")} className={overlayCluterItemCls}>
              {t("findBusinesses")}
            </Link>
            <span aria-hidden="true" className="w-px h-3.5 bg-surface/10" />
            <Link href="/login" className={overlayCluterItemCls}>
              {t("login")}
            </Link>
          </nav>
        )}

        <button
          type="button"
          onClick={() => { onClose(); menuTriggerRef.current?.focus(); }}
          aria-label={t("closeMenu")}
          className="flex items-center gap-2 text-body-sm text-surface/70 hover:text-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm min-h-[44px]"
        >
          {t("closeMenu")}
          <CloseIcon />
        </button>
      </div>

      {/* ----------------------------------------------------------------
          Main body — three columns (desktop) / single drill (mobile)
          ---------------------------------------------------------------- */}
      <div className="relative flex-1 overflow-y-auto page-x pt-8 nav-split:pt-12 pb-8">
        <div className="grid nav-split:grid-cols-[5fr_4fr_4fr] gap-8 nav-split:gap-12">

          {/* Col 1 — L1 sections
              Inner AnimatePresence driven by `open` so exit="exit" propagates to children
              independently of the container's object-form exit. */}
          <AnimatePresence>
            {open && (
              <motion.nav
                key="sections-nav"
                variants={sectionsListV}
                initial="hidden"
                animate="visible"
                exit="exit"
                aria-label={t("colSectionsLabel" as Parameters<typeof t>[0])}
                className={`flex-col gap-1 ${drillLevel !== 0 ? "hidden nav-split:flex" : "flex"}`}
              >
                {sections.map((section) => (
                  <motion.button
                    key={section.id}
                    variants={reduced ? {} : sectionItemV}
                    type="button"
                    onClick={() => handleSectionClick(section.id)}
                    aria-expanded={activeSectionId === section.id}
                    aria-controls={activeSectionId === section.id ? `nav-col2-${section.id}` : undefined}
                    className={`relative text-start font-display text-display-1 nav-split:text-display-0 leading-tight py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-nav-overlay rounded-sm w-fit ${
                      activeSectionId === section.id ? "text-surface" : "text-surface/30 hover:text-surface/70"
                    }`}
                  >
                    {t(section.labelKey as Parameters<typeof t>[0])}
                    <AnimatePresence>
                      {activeSectionId === section.id && (
                        <motion.span
                          key="underline"
                          className="absolute bottom-0 start-0 end-0 h-0.5 bg-surface rounded-full"
                          style={{ transformOrigin: locale === 'ar' ? 'right' : 'left' }}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1, transition: reduced ? { duration: 0 } : transitions.base }}
                          exit={{ scaleX: 0, transition: reduced ? { duration: 0 } : transitions.exit }}
                        />
                      )}
                    </AnimatePresence>
                  </motion.button>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>

          {/* Col 2 — selected section panel */}
          <div id={activeSectionId ? `nav-col2-${activeSectionId}` : undefined} className={`${drillLevel !== 1 ? "hidden nav-split:block" : "block"}`}>
            {/* Mobile back button */}
            <button
              type="button"
              onClick={() => { setDrillLevel(0); }}
              className="nav-split:hidden flex items-center gap-1.5 text-body-sm text-surface/50 hover:text-surface transition-colors mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm min-h-[44px]"
            >
              <IconArrow direction="start" size={12} />
              {t("backSections" as Parameters<typeof t>[0])}
            </button>

            {/* Col label — desktop only */}
            <p className="hidden nav-split:block text-ui-sm tracking-widest text-surface/50 mb-6 uppercase font-medium">
              {activeSection ? t(activeSection.labelKey as Parameters<typeof t>[0]) : ""}
            </p>

            <AnimatePresence mode="popLayout">
              {activeSection && (
                <motion.div
                  key={activeSection.id}
                  initial={reduced ? false : { opacity: 0, x: panelX }}
                  animate={{ opacity: 1, x: 0, transition: reduced ? { duration: 0 } : transitions.modal }}
                  exit={{ opacity: 0, x: panelX, transition: reduced ? { duration: 0 } : transitions.base }}
                >
                  <PanelCol
                    section={activeSection}
                    activeItemIndex={activeItemIndex}
                    onHubClick={handleHubClick}
                    onClose={onClose}
                    t={t}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Col 3 — selected hub's deep children */}
          <div className={`${drillLevel !== 2 ? "hidden nav-split:block" : "block"}`}>
            {/* Mobile back button */}
            <button
              type="button"
              onClick={() => { setDrillLevel(1); }}
              className="nav-split:hidden flex items-center gap-1.5 text-body-sm text-surface/50 hover:text-surface transition-colors mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm min-h-[44px]"
            >
              <IconArrow direction="start" size={12} />
              {t("backPrev" as Parameters<typeof t>[0])}
            </button>

            {/* Col label — desktop only; hidden until a hub with deep items is active */}
            {hasDeepContent && (
              <p className="hidden nav-split:block text-ui-sm tracking-widest text-surface/50 mb-6 uppercase font-medium">
                {t("colDeepLabel" as Parameters<typeof t>[0])}
              </p>
            )}

            <AnimatePresence mode="popLayout">
              <motion.div
                key={`${activeSectionId}-${activeItemIndex}`}
                initial={reduced ? false : { opacity: 0, x: panelX }}
                animate={{ opacity: 1, x: 0, transition: reduced ? { duration: 0 } : transitions.modal }}
                exit={{ opacity: 0, x: panelX, transition: reduced ? { duration: 0 } : transitions.base }}
              >
                <DeepCol activeItem={activeItem} onClose={onClose} t={t} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ----------------------------------------------------------------
          Quick links — pinned to overlay bottom, never scrolls
          ---------------------------------------------------------------- */}
      <nav
        aria-label={t("quickLinksLabel" as Parameters<typeof t>[0])}
        className="relative page-x flex items-center gap-6 flex-wrap border-t border-surface/10 py-4 shrink-0"
      >
        <span className="text-ui-sm tracking-widest text-surface/50 uppercase font-medium shrink-0">
          {t("quickLinksLabel" as Parameters<typeof t>[0])}
        </span>
        {quickLinks.map((ql) => (
          <Link
            key={ql.href}
            href={ql.href}
            onClick={onClose}
            className="text-body-sm text-surface/60 hover:text-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm min-h-[44px] flex items-center"
          >
            {t(ql.labelKey as Parameters<typeof t>[0])}
          </Link>
        ))}
      </nav>
    </motion.div>
  );
}
