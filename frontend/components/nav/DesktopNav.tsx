"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { spring, EASING, DURATION, transitions } from "@/lib/motion";
import { useTranslations } from "next-intl";
import Button from "@/components/Button";
import MegaPanel from "./MegaPanel";
import MobileMenu from "./MobileMenu";
import { buildNavItems, NavItemTranslated, NavRailTranslated } from "./NavConfig";

// ---------------------------------------------------------------------------
// Breakpoint constants — keep in sync with CSS custom properties in globals.css
// ---------------------------------------------------------------------------

const NAV_SPLIT = 1240;

// ---------------------------------------------------------------------------
// Tier detection — runs only on the client; SSR defaults to 'split'
// ---------------------------------------------------------------------------

type NavTier = "mobile" | "split";

function getTier(w: number): NavTier {
  return w < NAV_SPLIT ? "mobile" : "split";
}

function useNavTier(): NavTier {
  const [tier, setTier] = useState<NavTier>(() =>
    typeof window === "undefined" ? "split" : getTier(window.innerWidth)
  );

  useEffect(() => {
    const update = () => {
      const next = getTier(window.innerWidth);
      setTier((prev) => (prev === next ? prev : next));
    };
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  return tier;
}

// ---------------------------------------------------------------------------
// Inline icon components
// ---------------------------------------------------------------------------

interface DesktopNavProps {
  isTransparent: boolean;
  locale: string;
  altHref: string;
  stripHidden?: boolean;
  onPanelChange: (open: boolean) => void;
  onSearchChange: (open: boolean) => void;
  onMobileMenuChange: (open: boolean) => void;
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
    >
      <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="6" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2.5 16c0-3.5 2.91-5.5 6.5-5.5s6.5 2 6.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 13L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1"/>
      <rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/>
      <rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// SearchForm
// ---------------------------------------------------------------------------

interface SearchFormProps {
  searchQuery: string;
  onQueryChange: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  placeholder: string;
  ariaLabel: string;
  closeAriaLabel: string;
}

function SearchForm({ searchQuery, onQueryChange, onSubmit, onClose, inputRef, placeholder, ariaLabel, closeAriaLabel }: SearchFormProps) {
  return (
    <form onSubmit={onSubmit} className="flex items-center gap-2 w-full pe-1">
      <div className="shrink-0 ps-1.5 text-foreground-subtle" aria-hidden="true">
        <SearchIcon />
      </div>
      <input
        id="nav-search-input"
        ref={inputRef}
        type="search"
        value={searchQuery}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="flex-1 min-w-0 text-body-sm bg-transparent outline-none text-foreground placeholder:text-foreground-subtle"
      />
      <button
        type="button"
        onClick={onClose}
        aria-label={closeAriaLabel}
        className="shrink-0 flex items-center justify-center w-11 h-11 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 text-foreground-subtle hover:text-foreground hover:bg-scrim-5"
      >
        <CloseIcon />
      </button>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function DesktopNav({ isTransparent, locale, altHref, stripHidden = false, onPanelChange, onSearchChange, onMobileMenuChange }: DesktopNavProps) {
  const t = useTranslations("nav");
  const router = useRouter();
  const tier = useNavTier();

  const [{ openId, isSwitching }, setNavState] = useState<{ openId: string | null; isSwitching: boolean }>({ openId: null, isSwitching: false });
  const setOpenId = useCallback((id: string | null) => {
    setNavState(prev => ({ openId: id, isSwitching: prev.openId !== null && id !== null }));
  }, []);
  const triggerRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const navRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchToggleRef = useRef<HTMLButtonElement>(null); // primary bar search button
  const searchInputRef  = useRef<HTMLInputElement>(null);
  const searchRegionRef = useRef<HTMLDivElement>(null); // primary bar zone (click-outside anchor)
  const stripRegionRef  = useRef<HTMLDivElement>(null); // utility strip zone

  const reduced = useReducedMotion();

  // Per-trigger panel positioning. When openId changes, measure the active trigger's
  // distance from the page-x content edge and animate the panel to that position.
  // isSwitching is true when we're moving from one open panel to another — in that case
  // the old panel exits instantly (no linger) and the panel container slides to the trigger.
  const [panelInlineStart, setPanelInlineStart] = useState(0);
  const panelContainerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!openId) return;
    const trigger = triggerRefs.current.get(openId);
    const bar = barRef.current;
    if (!trigger || !bar) return;
    const isRTL = getComputedStyle(document.documentElement).direction === "rtl";
    const barPaddingStart = parseFloat(getComputedStyle(bar).paddingInlineStart) || 0;
    const barRect = bar.getBoundingClientRect();
    const triggerRect = trigger.getBoundingClientRect();
    let offset = isRTL
      ? barRect.right - barPaddingStart - triggerRect.right
      : triggerRect.left - barRect.left - barPaddingStart;
    offset = Math.max(0, offset);
    // In RTL, clamp so the panel's inline-end (left) edge stays within the content area.
    // The panel is already in the DOM at this point (useLayoutEffect fires after the
    // React DOM commit), so we can measure its rendered width before setting state.
    if (isRTL && panelContainerRef.current) {
      const panelEl = panelContainerRef.current.querySelector<HTMLElement>(`#nav-panel-${openId}`);
      if (panelEl) {
        const panelWidth = panelEl.getBoundingClientRect().width;
        const barPaddingEnd = parseFloat(getComputedStyle(bar).paddingInlineEnd) || 0;
        const contentLeft = barRect.left + barPaddingEnd;
        const contentRight = barRect.right - barPaddingStart;
        const projectedLeft = contentRight - offset - panelWidth;
        if (projectedLeft < contentLeft) {
          offset = Math.max(0, contentRight - panelWidth - contentLeft);
        }
      }
    }
    setPanelInlineStart(offset);
  }, [openId]);

  const navItems: NavItemTranslated[] = useMemo(() => buildNavItems(locale).map((item) => ({
    id: item.id,
    label: t(item.labelKey as Parameters<typeof t>[0]),
    panelType: item.panelType,
    groups: item.groups.map((group) => ({
      heading: group.headingKey ? t(group.headingKey as Parameters<typeof t>[0]) : undefined,
      headingHref: group.headingHref,
      links: group.links.map((link) => ({
        label: t(link.labelKey as Parameters<typeof t>[0]),
        href: link.href,
        desc: link.descKey ? t(link.descKey as Parameters<typeof t>[0]) : undefined,
      })),
    })),
    rail: item.rail ? ({
      kicker:    t(item.rail.kickerKey    as Parameters<typeof t>[0]),
      title:     t(item.rail.titleKey     as Parameters<typeof t>[0]),
      body:      t(item.rail.bodyKey      as Parameters<typeof t>[0]),
      linkLabel: t(item.rail.linkLabelKey as Parameters<typeof t>[0]),
      href:      item.rail.href,
    } satisfies NavRailTranslated) : undefined,
  })), [locale, t]);

  const close = useCallback(() => {
    setOpenId(null);
  }, [setOpenId]);

  const toggle = (id: string) => {
    if (openId === id) { setOpenId(null); return; }
    setOpenId(id);
  };

  useEffect(() => { onPanelChange(openId !== null); },  [openId, onPanelChange]);
  useEffect(() => { onSearchChange(isSearchOpen); },    [isSearchOpen, onSearchChange]);

  useEffect(() => {
    if (isSearchOpen) searchInputRef.current?.focus();
  }, [isSearchOpen]);

  // Panel: Escape closes and returns focus; mousedown outside closes
  useEffect(() => {
    if (!openId) return;
    const onMouseDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const trigger = triggerRefs.current.get(openId);
        close();
        trigger?.focus();
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openId, close]);

  const openSearch = useCallback(() => {
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
    setSearchQuery("");
    const w = typeof window !== "undefined" ? window.innerWidth : 0;
    if (w >= NAV_SPLIT) searchToggleRef.current?.focus();
  }, []);

  // Search: Escape and outside-click close the overlay
  useEffect(() => {
    if (!isSearchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    const onDown = (e: MouseEvent) => {
      if (searchRegionRef.current && !searchRegionRef.current.contains(e.target as Node)) {
        closeSearch();
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [isSearchOpen, closeSearch]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    closeSearch();
    router.push(`/${locale}/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const labelColor = isTransparent
    ? "text-surface/80 hover:text-surface"
    : "text-foreground-muted hover:text-foreground";
  const activeLabelColor = isTransparent ? "text-surface" : "text-foreground";
  const iconCls = isTransparent
    ? "text-surface/80 hover:text-surface hover:bg-surface/10"
    : "text-foreground-subtle hover:text-foreground hover:bg-scrim-5";

  const openItem = navItems.find((i) => i.id === openId);

  const searchFormProps: SearchFormProps = {
    searchQuery,
    onQueryChange: setSearchQuery,
    onSubmit: handleSearchSubmit,
    onClose: closeSearch,
    inputRef: searchInputRef,
    placeholder: t("searchPlaceholder"),
    ariaLabel: t("searchAriaLabel"),
    closeAriaLabel: t("searchClose"),
  };

  return (
    <div ref={navRef} className="flex flex-col w-full relative">

      {/* ----------------------------------------------------------------
          Utility strip — collapses on scroll-down, reveals on scroll-up
          ---------------------------------------------------------------- */}
      <motion.div
        animate={{
          height: stripHidden ? 0 : "auto",
          opacity: stripHidden ? 0 : 1,
        }}
        transition={
          reduced
            ? { duration: 0 }
            : {
                type: "tween",
                ease: stripHidden ? EASING.in : EASING.out,
                duration: stripHidden ? DURATION.quick : DURATION.base,
              }
        }
        className="overflow-hidden"
      >
      <div className="hidden nav-split:flex page-x items-center py-1.5 justify-end">
        <div ref={stripRegionRef} className="relative flex items-center">

          {/* Pill container */}
          <div className={`flex items-center p-1 rounded-xl ${isTransparent ? "bg-surface/10" : "bg-foreground/6"}`}>

            {/* Find Businesses */}
            <Link
              href={`/${locale}/network`}
              className={`flex items-center gap-1.5 h-8 px-3 text-body-sm font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                isTransparent
                  ? "text-surface/80 hover:text-surface hover:bg-surface/[0.14]"
                  : "text-foreground-muted hover:text-foreground hover:bg-scrim-5"
              }`}
            >
              <GridIcon />
              {t("findBusinesses")}
            </Link>

            <span aria-hidden="true" className={`w-px h-4.5 ${isTransparent ? "bg-surface/20" : "bg-foreground/12"}`} />

            {/* Login */}
            <Link
              href="/member-portal"
              className={`flex items-center gap-1.5 h-8 px-3 text-body-sm font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                isTransparent
                  ? "text-surface/80 hover:text-surface hover:bg-surface/[0.14]"
                  : "text-foreground-muted hover:text-foreground hover:bg-scrim-5"
              }`}
            >
              <PersonIcon />
              {t("login")}
            </Link>

            <span aria-hidden="true" className={`w-px h-4.5 ${isTransparent ? "bg-surface/20" : "bg-foreground/12"}`} />

            {/* Language toggle */}
            <Link
              href={altHref}
              hrefLang={locale === "en" ? "ar" : "en"}
              className={`flex items-center h-8 px-3 text-body-sm font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                isTransparent
                  ? "text-surface/80 hover:text-surface hover:bg-surface/[0.14]"
                  : "text-foreground-muted hover:text-foreground hover:bg-scrim-5"
              }`}
            >
              {t("language")}
            </Link>
          </div>

        </div>
      </div>
      </motion.div>

      {/* ----------------------------------------------------------------
          Primary nav bar row
          ---------------------------------------------------------------- */}
      <div ref={barRef} className="page-x h-16 flex items-center justify-between gap-4 nav-split:gap-6">
        {/* Logo — crossfade between white (hero) and colour (light bg) variants */}
        <Link
          href={`/${locale}`}
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
        >
          <div className="relative">
            <motion.div
              animate={{ opacity: isTransparent ? 1 : 0 }}
              transition={reduced ? { duration: 0 } : transitions.base}
            >
              <Image src="/svg/logo.svg" alt="ADCCI" width={160} height={40} className="h-10 nav-split:h-11 w-auto brightness-0 invert" priority />
            </motion.div>
            <motion.div
              className="absolute inset-0"
              aria-hidden="true"
              animate={{ opacity: isTransparent ? 0 : 1 }}
              transition={reduced ? { duration: 0 } : transitions.base}
            >
              <Image src="/svg/logo-color.svg" alt="" width={160} height={40} className="h-10 nav-split:h-11 w-auto" priority />
            </motion.div>
          </div>
        </Link>

        {/* Primary nav items — hidden below nav-split */}
        <nav aria-label={t("primaryNavAriaLabel")} className="hidden nav-split:flex items-center nav-split:gap-1 min-w-0">
          {navItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => { if (el) triggerRefs.current.set(item.id, el); }}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`nav-panel-${item.id}`}
                aria-haspopup="dialog"
                onClick={() => toggle(item.id)}
                className={`relative flex items-center gap-1 nav-split:px-3 nav-split:py-2 nav-split:text-body-sm min-h-[44px] rounded-sm whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                  isOpen ? `${activeLabelColor} font-semibold` : `font-medium ${labelColor}`
                }`}
              >
                {item.label}
                <ChevronIcon open={isOpen} />
                {isOpen && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-1 start-3 end-3 h-0.5 bg-foreground rounded-full"
                    transition={reduced ? { duration: 0 } : spring}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Utility cluster
            Tiers (viewport width):
            nav-split+ (≥1240): [CTA] [—]  (search/lang/login live in the strip above)
            <nav-split (<1240):  [CTA-short] [hamburger]
        */}
        <div className="flex items-center gap-2 nav-split:gap-3 shrink-0">

          <div ref={searchRegionRef} className="relative flex items-center gap-2 nav-split:gap-3">
            {/* Search toggle — desktop only */}
            <button
              ref={searchToggleRef}
              type="button"
              aria-label={t("searchAriaLabel")}
              aria-expanded={isSearchOpen}
              aria-controls="nav-search-input"
              onClick={openSearch}
              className={`hidden nav-split:flex items-center justify-center w-9 h-9 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${iconCls}`}
            >
              <SearchIcon />
            </button>

            {/* CTA — visible at all tiers (responsive label) */}
            <Button
              variant={isTransparent ? "outline-light" : "brand"}
              size="sm"
              href={`/${locale}/join`}
            >
              <span className="hidden sm:inline">{t("becomeMember")}</span>
              <span className="sm:hidden">{t("joinShort")}</span>
            </Button>

            {/* Search overlay — expands over the right cluster when active.
                Uses scaleX instead of width to avoid per-frame layout recalculation. */}
            <AnimatePresence>
              {isSearchOpen && tier === "split" && (
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1, transition: reduced ? { duration: 0 } : transitions.base }}
                  exit={{ opacity: 0, scaleX: 0, transition: reduced ? { duration: 0 } : transitions.exit }}
                  style={{ transformOrigin: locale === "ar" ? "left" : "right" }}
                  className="absolute inset-y-0 end-0 w-[20vw] flex items-center overflow-hidden bg-surface rounded-lg shadow-card"
                >
                  <SearchForm {...searchFormProps} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Hamburger — outside the expandable zone, never covered by the search overlay */}
          <div className="nav-split:hidden">
            <MobileMenu
              isTransparent={isTransparent}
              locale={locale}
              altHref={altHref}
              onOpenChange={onMobileMenuChange}
            />
          </div>
        </div>
      </div>

      {/* Panel container — slides to sit below the active trigger button.
          The motion.div animates marginInlineStart (spring) when switching between items,
          instant on first open. mode="popLayout" keeps the exiting panel out of flow.
          switching=true makes MegaPanel exit instantly so the old panel never lingers. */}
      <div className="absolute top-full start-0 end-0 pointer-events-none overflow-x-clip">
        <div className="page-x pt-3 pb-4">
          <motion.div
            ref={panelContainerRef}
            animate={{ marginInlineStart: `${panelInlineStart}px` }}
            transition={
              reduced ? { duration: 0 }
              : isSwitching ? { type: "spring", stiffness: 500, damping: 44, mass: 0.6 }
              : { duration: 0 }
            }
          >
            <AnimatePresence mode="popLayout">
              {openId && openItem && (
                <MegaPanel
                  key={openId}
                  id={openItem.id}
                  label={openItem.label}
                  groups={openItem.groups}
                  rail={openItem.rail}
                  switching={isSwitching}
                  onLinkClick={close}
                />
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
