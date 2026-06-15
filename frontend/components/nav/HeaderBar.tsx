"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { transitions } from "@/lib/motion";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

// ---------------------------------------------------------------------------
// Inline icons
// ---------------------------------------------------------------------------

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 13L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function HamburgerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="2.5" width="13" height="11.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 14V10h4v4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M5 6h1.5M9.5 6H11M5 9h1.5M9.5 9H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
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
      <div className="shrink-0 ps-2 text-foreground-subtle" aria-hidden="true">
        <SearchIcon />
      </div>
      <input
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
        className="shrink-0 flex items-center justify-center min-h-[44px] min-w-[44px] rounded-btn transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 text-foreground-subtle hover:text-foreground hover:bg-scrim-5"
      >
        <CloseIcon />
      </button>
    </form>
  );
}

// ---------------------------------------------------------------------------
// RightCluster — nav pill/bar containing Menu (left) + Become a Member (right).
// Figma node 246-246: dark glass backdrop, white inset card on the right half.
// Two variants: "pill" (glass pill shape) and "bar" (bordered bar, light or glass).
// ---------------------------------------------------------------------------

interface RightClusterProps {
  /** pill = dark glass pill shape; bar = bordered bar (color driven by isGlass) */
  variant: "pill" | "bar";
  /** glass = dark-glass color scheme; light = white-bar color scheme */
  isGlass: boolean;
  navOpen: boolean;
  locale: string;
  menuTriggerRef: React.RefObject<HTMLButtonElement | null>;
  onMenuOpen: () => void;
  reduced: boolean | null;
}

function RightCluster({ variant, isGlass, navOpen, locale, menuTriggerRef, onMenuOpen, reduced }: RightClusterProps) {
  const t = useTranslations("nav");
  const p = (path: string) => `/${locale}${path}`;

  const containerCls =
    variant === "pill"
      ? "flex items-center h-12 bg-scrim-20 backdrop-blur-section rounded-btn border border-surface/25 shrink-0"
      : `flex items-center rounded-btn shrink-0 h-11 border ${isGlass ? "border-surface/25" : "border-foreground/10"}`;

  const menuCls = isGlass
    ? "text-surface hover:bg-white/10"
    : "text-foreground hover:bg-foreground/8";

  const sepCls = isGlass ? "bg-white/20" : "bg-foreground/12";

  const bmCardCls = isGlass
    ? "bg-surface text-foreground hover:bg-brand hover:text-surface"
    : "bg-foreground text-surface hover:bg-foreground/90";

  // Pill uses h-10 (fits 48px container with my-1); bar uses h-9 (fits 44px container with my-1)
  const bmH = variant === "pill" ? "h-10" : "h-9";

  return (
    <div className={containerCls}>
      {/* Menu — left side of the pill per Figma */}
      <button
        ref={menuTriggerRef}
        type="button"
        aria-label={navOpen ? t("closeMenu") : t("openMenu")}
        aria-expanded={navOpen}
        aria-controls="fullscreen-nav"
        onClick={onMenuOpen}
        className={`flex items-center gap-2 px-4 h-full text-body-sm font-medium transition-colors rounded-s-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${menuCls}`}
      >
        <AnimatePresence mode="sync" initial={false}>
          {navOpen ? (
            <motion.span
              key="close"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: reduced ? { duration: 0 } : transitions.base }}
              exit={{ opacity: 0, transition: reduced ? { duration: 0 } : transitions.base }}
            >
              <CloseIcon size={16} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: reduced ? { duration: 0 } : transitions.base }}
              exit={{ opacity: 0, transition: reduced ? { duration: 0 } : transitions.base }}
            >
              <HamburgerIcon />
            </motion.span>
          )}
        </AnimatePresence>
        <span className="hidden nav-cluster:inline">{t("menuTrigger")}</span>
      </button>

      <span aria-hidden="true" className={`w-px h-5 shrink-0 ${sepCls}`} />

      {/* Become a Member — inset card, right side of pill */}
      <Link
        href={p("/membership/join")}
        className={`flex items-center px-5 ${bmH} my-1 ms-0 me-1 text-body-sm rounded-[6px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${bmCardCls}`}
      >
        <span className="hidden nav-cluster:inline">{t("becomeMember")}</span>
        <span className="nav-cluster:hidden">{t("joinShort")}</span>
      </Link>
    </div>
  );
}

// ---------------------------------------------------------------------------
// HeaderBar
// ---------------------------------------------------------------------------

export interface HeaderBarProps {
  locale: string;
  altHref: string;
  isTransparent: boolean;
  isCondensed: boolean;
  isPill: boolean;
  navOpen: boolean;
  onMenuOpen: () => void;
  onSearchChange: (open: boolean) => void;
  menuTriggerRef: React.RefObject<HTMLButtonElement | null>;
}

export default function HeaderBar({
  locale,
  altHref,
  isTransparent,
  isCondensed,
  isPill,
  navOpen,
  onMenuOpen,
  onSearchChange,
  menuTriggerRef,
}: HeaderBarProps) {
  const t = useTranslations("nav");
  const router = useRouter();
  const reduced = useReducedMotion();
  const p = (path: string) => `/${locale}${path}`;

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchToggleRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const searchRegionRef = useRef<HTMLDivElement>(null);

  const openSearch = useCallback(() => {
    setIsSearchOpen(true);
    onSearchChange(true);
  }, [onSearchChange]);

  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
    setSearchQuery("");
    onSearchChange(false);
    searchToggleRef.current?.focus();
  }, [onSearchChange]);

  useEffect(() => {
    if (isSearchOpen) searchInputRef.current?.focus();
  }, [isSearchOpen]);

  // Close search when nav overlay opens or cluster condenses
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-directional sync: nav/layout state → search state, no cycle
    if ((isCondensed || navOpen) && isSearchOpen) closeSearch();
  }, [isCondensed, navOpen, isSearchOpen, closeSearch]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeSearch(); };
    const onDown = (e: MouseEvent) => {
      if (searchRegionRef.current && !searchRegionRef.current.contains(e.target as Node)) closeSearch();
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

  // Glass = dark surface (hero or pill); light = white scrolled bar
  const isGlass = isPill || isTransparent;

  const utilCls = isGlass
    ? "text-surface/75 hover:text-surface hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
    : "text-foreground-muted hover:text-foreground hover:bg-foreground/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm";

  const utilSepCls = isGlass ? "bg-white/20" : "bg-foreground/10";

  const searchOverlayCls = isGlass
    ? "bg-glass-60 backdrop-blur-section border border-surface/15"
    : "bg-surface shadow-card border border-foreground/8";

  return (
    <div className={`page-x flex items-center justify-between gap-6 transition-[height] duration-200 ease-out ${isPill ? "h-20" : "h-16"}`}>

      {/* Logo — crossfades white ↔ colour based on surface */}
      <Link
        href={`/${locale}`}
        className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
      >
        <div className="relative">
          <Image src="/svg/logo.svg" alt="ADCCI" width={160} height={40} className="h-9 nav-cluster:h-10 w-auto brightness-0 invert" priority />
          {/* Colour logo fades in over the white base — single animated layer avoids the double-ghost artefact */}
          <motion.div
            className="absolute inset-0"
            aria-hidden="true"
            animate={{ opacity: isTransparent ? 0 : 1 }}
            transition={reduced ? { duration: 0 } : transitions.modal}
          >
            <Image src="/svg/logo-color.svg" alt="" width={160} height={40} className="h-9 nav-cluster:h-10 w-auto" priority />
          </motion.div>
        </div>
      </Link>

      {/* Right side: quiet utility group + gap + nav pill/bar */}
      <div className="flex items-center gap-8 shrink-0">

        {/* Quiet utility group — desktop only, outside the pill, collapses when condensed */}
        <div
          ref={searchRegionRef}
          className={`relative items-center text-body-sm ${isCondensed ? "hidden" : "hidden nav-cluster:flex"}`}
        >
          <div className={`flex items-center transition-opacity duration-150 ${isSearchOpen ? "opacity-0 pointer-events-none" : "opacity-100"}`}>

            {/* Search */}
            <button
              ref={searchToggleRef}
              type="button"
              aria-label={t("searchAriaLabel")}
              aria-expanded={isSearchOpen}
              onClick={openSearch}
              className={`flex items-center gap-1.5 min-h-[44px] px-2 ${utilCls}`}
            >
              <SearchIcon />
              <span>{t("searchAriaLabel")}</span>
            </button>

            <span aria-hidden="true" className={`w-px h-3.5 shrink-0 mx-1 ${utilSepCls}`} />

            {/* Find Businesses */}
            <Link href={p("/find-businesses")} className={`flex items-center gap-1.5 min-h-[44px] px-2 ${utilCls}`}>
              <BuildingIcon />
              {t("findBusinesses")}
            </Link>

            <span aria-hidden="true" className={`w-px h-3.5 shrink-0 mx-1 ${utilSepCls}`} />

            {/* Language toggle */}
            <Link href={altHref} hrefLang={locale === "en" ? "ar" : "en"} className={`flex items-center min-h-[44px] px-2 ${utilCls}`}>
              {t("language")}
            </Link>

          </div>

          {/* Search overlay — expands over the utility group from the end */}
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0, transition: reduced ? { duration: 0 } : transitions.modal }}
                exit={{ opacity: 0, y: -4, transition: reduced ? { duration: 0 } : transitions.base }}
                className={`absolute inset-y-[-6px] end-0 w-[min(360px,50vw)] flex items-center overflow-hidden rounded-btn z-10 ${searchOverlayCls}`}
              >
                <SearchForm
                  searchQuery={searchQuery}
                  onQueryChange={setSearchQuery}
                  onSubmit={handleSearchSubmit}
                  onClose={closeSearch}
                  inputRef={searchInputRef}
                  placeholder={t("searchPlaceholder")}
                  ariaLabel={t("searchAriaLabel")}
                  closeAriaLabel={t("searchClose")}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nav pill/bar: Menu + Become a Member */}
        <RightCluster
          variant={isPill ? "pill" : "bar"}
          isGlass={isGlass}
          navOpen={navOpen}
          locale={locale}
          menuTriggerRef={menuTriggerRef}
          onMenuOpen={onMenuOpen}
          reduced={reduced}
        />
      </div>
    </div>
  );
}
