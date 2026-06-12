"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
const NAV_FULL  = 1640;

// ---------------------------------------------------------------------------
// Tier detection — runs only on the client; SSR defaults to 'full'
// ---------------------------------------------------------------------------

type NavTier = "mobile" | "split" | "full";

function getTier(w: number): NavTier {
  return w < NAV_SPLIT ? "mobile" : w < NAV_FULL ? "split" : "full";
}

function useNavTier(): NavTier {
  const [tier, setTier] = useState<NavTier>(() =>
    typeof window === "undefined" ? "full" : getTier(window.innerWidth)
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
        className="shrink-0 flex items-center justify-center w-7 h-7 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 text-foreground-subtle hover:text-foreground hover:bg-scrim-5"
      >
        <CloseIcon />
      </button>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function DesktopNav({ isTransparent, locale, altHref, onPanelChange, onSearchChange, onMobileMenuChange }: DesktopNavProps) {
  const t = useTranslations("nav");
  const router = useRouter();
  const tier = useNavTier();

  const [openId, setOpenId] = useState<string | null>(null);
  const [panelOffset, setPanelOffset] = useState(0);
  const stagedOffsetRef = useRef(0);
  const triggerRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const navRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  // Two separate states so controls only reappear after the exit animation completes.
  // controlsVisible drives both the strip controls (split tier) and the primary bar
  // controls (full tier) — only one zone is active at any given time.
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const searchToggleRef      = useRef<HTMLButtonElement>(null); // primary bar (full tier)
  const stripSearchToggleRef = useRef<HTMLButtonElement>(null); // utility strip (split tier)
  const searchInputRef  = useRef<HTMLInputElement>(null);
  const searchRegionRef = useRef<HTMLDivElement>(null); // primary bar zone
  const stripRegionRef  = useRef<HTMLDivElement>(null); // utility strip zone

  const reduced = useReducedMotion();

  const navItems: NavItemTranslated[] = useMemo(() => buildNavItems(locale).map((item) => ({
    id: item.id,
    label: t(item.labelKey as Parameters<typeof t>[0]),
    panelType: item.panelType,
    wide: item.wide,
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
    stagedOffsetRef.current = 0;
    // panelOffset resets in onExitComplete — don't touch it here or the panel drags left mid-exit.
  }, []);

  // Computes the offset for `id` and writes it to stagedOffsetRef — does NOT call
  // setPanelOffset. Callers decide when to flush: immediately (open from null) or
  // after the exit animation completes (switch between panels).
  const stageOffset = useCallback((id: string) => {
    const item = navItems.find((i) => i.id === id);
    const visibleGroupCount = item?.groups.filter((g) => g.links.length > 0).length ?? 0;
    if (visibleGroupCount >= 2) { stagedOffsetRef.current = 0; return; }

    const trigger = triggerRefs.current.get(id);
    const bar = barRef.current;
    if (!trigger || !bar) { stagedOffsetRef.current = 0; return; }

    const barRect = bar.getBoundingClientRect();
    const trigRect = trigger.getBoundingClientRect();
    const barPaddingStart = parseFloat(getComputedStyle(bar).paddingInlineStart);
    const contentWidth = barRect.width - barPaddingStart * 2;
    const isRTL = getComputedStyle(document.documentElement).direction === "rtl";

    const triggerOffset = isRTL
      ? barRect.right - barPaddingStart - trigRect.right
      : trigRect.left - barRect.left - barPaddingStart;

    const PANEL_EST = 340;
    stagedOffsetRef.current = Math.min(Math.max(0, triggerOffset), Math.max(0, contentWidth - PANEL_EST));
  }, [navItems]);

  const toggle = (id: string) => {
    const isClosing = openId === id;
    if (isClosing) {
      setOpenId(null);
      stagedOffsetRef.current = 0;
      // panelOffset resets in onExitComplete — don't touch it here.
      return;
    }
    stageOffset(id);
    if (openId === null) {
      // Nothing exiting — apply offset immediately so panel enters at the right position.
      setPanelOffset(stagedOffsetRef.current);
    }
    // When switching panels, offset is applied in AnimatePresence onExitComplete so the
    // exiting panel never jumps to the new trigger's position mid-animation.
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
    setControlsVisible(false);
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
    setSearchQuery("");
    // Return focus to whichever toggle is currently visible
    const w = typeof window !== "undefined" ? window.innerWidth : Infinity;
    const activeToggle =
      w >= NAV_SPLIT && w < NAV_FULL
        ? stripSearchToggleRef.current
        : searchToggleRef.current;
    activeToggle?.focus();
    // controlsVisible is restored in each AnimatePresence onExitComplete,
    // ensuring controls only reappear after the exit animation finishes.
  }, []);

  // Search: Escape and outside-click close the overlay
  useEffect(() => {
    if (!isSearchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    const onDown = (e: MouseEvent) => {
      const outside = (ref: React.RefObject<HTMLDivElement | null>) =>
        ref.current && !ref.current.contains(e.target as Node);
      if (outside(searchRegionRef) && outside(stripRegionRef)) closeSearch();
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
  const logoFilter = isTransparent ? "brightness-0 invert" : "brightness-0";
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
          Utility strip — visible only in two-row tier (nav-split to nav-full)
          Contains: search, language toggle, login
          ---------------------------------------------------------------- */}
      <div className={`hidden nav-split:flex nav-full:hidden page-x items-center py-1 ${isTransparent ? "" : "border-b border-foreground/8"}`}>
        {/* w-full + justify-end so the search overlay can stretch the full content width */}
        <div ref={stripRegionRef} className="relative flex items-center justify-end gap-2 w-full">

          {/* Strip controls — fade out when search opens */}
          <motion.div
            animate={{
              opacity: controlsVisible ? 1 : 0,
              transition: reduced
                ? { duration: 0 }
                : controlsVisible
                  ? { type: "tween", ease: EASING.out, duration: DURATION.base, delay: 0.08 }
                  : { type: "tween", ease: EASING.in,  duration: DURATION.quick },
            }}
            className={`flex items-center gap-1${controlsVisible ? "" : " pointer-events-none select-none"}`}
            aria-hidden={!controlsVisible || undefined}
          >
            {/* Search toggle */}
            <button
              ref={stripSearchToggleRef}
              type="button"
              aria-label={t("searchAriaLabel")}
              aria-expanded={isSearchOpen}
              aria-controls="nav-search-input"
              onClick={openSearch}
              className={`flex items-center justify-center w-8 h-8 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${iconCls}`}
            >
              <SearchIcon />
            </button>

            {/* Separator between search and lang/login cluster */}
            <span aria-hidden="true" className={`w-px h-3.5 mx-1 ${isTransparent ? "bg-surface/20" : "bg-foreground/12"}`} />

            {/* Language toggle */}
            <Link
              href={altHref}
              hrefLang={locale === "en" ? "ar" : "en"}
              className={`flex items-center h-8 px-2.5 text-body-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                isTransparent
                  ? "text-surface/80 hover:text-surface hover:bg-surface/10"
                  : "text-foreground-muted hover:text-foreground hover:bg-scrim-5"
              }`}
            >
              {t("language")}
            </Link>

            {/* Login */}
            <Link
              href="/member-portal"
              aria-label={t("login")}
              className={`flex items-center gap-1.5 h-8 px-2.5 text-body-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                isTransparent
                  ? "text-surface/80 hover:text-surface hover:bg-surface/10"
                  : "text-foreground-muted hover:text-foreground hover:bg-scrim-5"
              }`}
            >
              <PersonIcon />
              <span>{t("login")}</span>
            </Link>
          </motion.div>

          {/* Strip search overlay — only in split tier */}
          <AnimatePresence onExitComplete={() => setControlsVisible(true)}>
            {isSearchOpen && tier === "split" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: reduced ? { duration: 0 } : transitions.base }}
                exit={{ opacity: 0, transition: reduced ? { duration: 0 } : transitions.exit }}
                className="absolute inset-y-0 end-0 w-[20vw] flex items-center overflow-hidden"
              >
                <SearchForm {...searchFormProps} />
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* ----------------------------------------------------------------
          Primary nav bar row
          ---------------------------------------------------------------- */}
      <div ref={barRef} className="page-x h-16 nav-full:h-20 flex items-center justify-between gap-4 nav-split:gap-6 nav-full:gap-8">
        {/* Logo */}
        <Link
          href={`/${locale}`}
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
        >
          <Image
            src="/svg/logo.svg"
            alt="ADCCI"
            width={160}
            height={40}
            className={`h-8 nav-split:h-9 w-auto transition-[filter] duration-200 ${logoFilter}`}
            priority
          />
        </Link>

        {/* Primary nav items — hidden below nav-split; tighter sizing in split tier */}
        <nav aria-label={t("primaryNavAriaLabel")} className="hidden nav-split:flex items-center nav-split:gap-0.5 nav-full:gap-1 min-w-0">
          {navItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => { if (el) triggerRefs.current.set(item.id, el); }}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`nav-panel-${item.id}`}
                aria-haspopup="true"
                onClick={() => toggle(item.id)}
                className={`relative flex items-center gap-1 nav-split:px-1.5 xl:px-1.5 nav-full:px-3 nav-split:py-1.5 xl:py-1.5 nav-full:py-2 nav-split:text-ui-md nav-full:text-body-sm rounded-sm whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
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
            nav-full+ (≥1640): [search] [lang] [login] | [CTA-full] [—]
            nav-split (1240–1639): [CTA-full] [hamburger]  (search/lang/login live in the strip above)
            <nav-split (<1240):  [CTA-short] [hamburger]
        */}
        <div className="flex items-center gap-2 nav-split:gap-3 shrink-0">

          {/* Expandable zone for the full-tier (≥1640) inline utilities + CTA.
              At nav-split tier the inner controls are hidden; only CTA stays visible. */}
          <div ref={searchRegionRef} className="relative flex items-center gap-2 nav-split:gap-3">

            {/* Controls + CTA — in split tier only the CTA is visible here (utilities live in the
                strip above), so we never fade this div in split tier to keep the CTA intact. */}
            <motion.div
              animate={{
                opacity: (tier !== "full" || controlsVisible) ? 1 : 0,
                transition: reduced
                  ? { duration: 0 }
                  : (tier !== "full" || controlsVisible)
                    ? { type: "tween", ease: EASING.out, duration: DURATION.base }
                    : { type: "tween", ease: EASING.in,  duration: DURATION.quick },
              }}
              className={`flex items-center gap-2 nav-split:gap-3${(tier !== "full" || controlsVisible) ? "" : " pointer-events-none select-none"}`}
              aria-hidden={(tier === "full" && !controlsVisible) || undefined}
            >
              {/* Search toggle — full tier only */}
              <div className="hidden nav-full:flex">
                <button
                  ref={searchToggleRef}
                  type="button"
                  aria-label={t("searchAriaLabel")}
                  aria-expanded={isSearchOpen}
                  aria-controls="nav-search-input"
                  onClick={openSearch}
                  className={`flex items-center justify-center w-9 h-9 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${iconCls}`}
                >
                  <SearchIcon />
                </button>
              </div>

              {/* Language toggle — full tier only */}
              <Link
                href={altHref}
                hrefLang={locale === "en" ? "ar" : "en"}
                className={`hidden nav-full:flex items-center h-9 px-2.5 text-body-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                  isTransparent
                    ? "text-surface/80 hover:text-surface hover:bg-surface/10"
                    : "text-foreground-muted hover:text-foreground hover:bg-scrim-5"
                }`}
              >
                {t("language")}
              </Link>

              {/* Login — full tier only; always shows text at nav-full+ */}
              <Link
                href="/member-portal"
                aria-label={t("login")}
                className={`hidden nav-full:flex items-center gap-1.5 h-9 px-2.5 text-body-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                  isTransparent
                    ? "text-surface/80 hover:text-surface hover:bg-surface/10"
                    : "text-foreground-muted hover:text-foreground hover:bg-scrim-5"
                }`}
              >
                <PersonIcon />
                <span>{t("login")}</span>
              </Link>

              {/* CTA — visible at all tiers (responsive label) */}
              <Button
                variant={isTransparent ? "solid-light" : "brand"}
                size="sm"
                href={`/${locale}/membership`}
              >
                <span className="hidden sm:inline">{t("becomeMember")}</span>
                <span className="sm:hidden">{t("joinShort")}</span>
              </Button>
            </motion.div>

            {/* Primary bar search overlay — full tier only.
                onExitComplete restores controlsVisible after the exit finishes. */}
            <AnimatePresence onExitComplete={() => setControlsVisible(true)}>
              {isSearchOpen && tier === "full" && (
                <motion.div
                  initial={{ width: 36, opacity: 0 }}
                  animate={{
                    width: "100%",
                    opacity: 1,
                    transition: reduced ? { duration: 0 } : {
                      width:   { type: "tween", ease: EASING.smooth, duration: DURATION.medium },
                      opacity: { type: "tween", ease: EASING.out,    duration: DURATION.medium },
                    },
                  }}
                  exit={{
                    width: 36,
                    opacity: 0,
                    transition: reduced ? { duration: 0 } : {
                      opacity: { type: "tween", ease: EASING.in, duration: DURATION.base },
                      width:   transitions.exit,
                    },
                  }}
                  className="absolute inset-y-0 start-0 overflow-hidden flex items-center border-b border-divider"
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

      {/* Panel container */}
      <div className="absolute top-full start-0 end-0 pointer-events-none overflow-x-clip">
        <div className="page-x pt-3 pb-4">
          <div style={{ marginInlineStart: panelOffset }}>
            <AnimatePresence
              mode="wait"
              onExitComplete={() => setPanelOffset(stagedOffsetRef.current)}
            >
              {openId && openItem && (
                <MegaPanel
                  key={openId}
                  id={openItem.id}
                  label={openItem.label}
                  groups={openItem.groups}
                  rail={openItem.rail}
                  wide={openItem.wide}
                  onLinkClick={close}
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
