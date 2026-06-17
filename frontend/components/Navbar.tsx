"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASING, DURATION } from "@/lib/motion";
import HeaderBar from "./nav/HeaderBar";
import FullScreenNav from "./nav/FullScreenNav";
import NavbarMegamenu from "./NavbarMegamenu";

// ← flip to true to use the pre-PR#41 megamenu nav
const USE_MEGAMENU_NAV = true;

const HIDE_THRESHOLD  = 120; // px — full-nav hide/reveal kicks in past this point
const STRIP_THRESHOLD = 40;  // px — utility cluster collapses (isCondensed) past this point
const DELTA = 5;             // directional dead-zone to suppress micro-scroll jitter

export default function Navbar() {
  if (USE_MEGAMENU_NAV) return <NavbarMegamenu />;

  const locale = useLocale();
  const pathname = usePathname();
  const reduced = useReducedMotion();

  const [scrolled, setScrolled]           = useState(false);
  const [navOverlayOpen, setNavOverlayOpen] = useState(false);
  const [searchOpen, setSearchOpen]       = useState(false);
  const [hidden, setHidden]               = useState(false);
  const [isCondensed, setIsCondensed]     = useState(false);
  const [isPill, setIsPill]               = useState(true);

  const isHomepage = pathname === `/${locale}`;
  const isTransparent = isHomepage && !scrolled && !searchOpen;

  const altLocale = locale === "en" ? "ar" : "en";
  const base = pathname ?? `/${locale}`;
  const altHref = base.startsWith(`/${locale}`) ? `/${altLocale}${base.slice(locale.length + 1)}` : base;

  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  // Refs so the scroll handler reads current values without recreating on every state change
  const lastScrollYRef      = useRef(0);
  const navOverlayOpenRef   = useRef(false);
  const searchOpenRef       = useRef(false);
  const focusInsideRef      = useRef(false);
  const headerRef           = useRef<HTMLElement>(null);

  useEffect(() => { navOverlayOpenRef.current = navOverlayOpen; }, [navOverlayOpen]);
  useEffect(() => { searchOpenRef.current = searchOpen; },       [searchOpen]);

  // Scroll handler — runs once; refs supply dynamic blocking conditions
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScrollYRef.current;

      if (isHomepage) setScrolled(y > 80);

      const blocked =
        navOverlayOpenRef.current ||
        searchOpenRef.current     ||
        focusInsideRef.current;

      if (!blocked) {
        if (y <= HIDE_THRESHOLD)       setHidden(false);
        else if (Math.abs(dy) > DELTA) setHidden(dy > 0);

        if (y <= STRIP_THRESHOLD)      setIsCondensed(false);
        else if (Math.abs(dy) > DELTA) setIsCondensed(dy > 0);

        setIsPill(y < STRIP_THRESHOLD);
      }

      lastScrollYRef.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // sync on mount
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHomepage]);

  // Focus tracking — keep header visible while a control inside has keyboard focus
  const handleFocusIn  = () => { focusInsideRef.current = true; };
  const handleFocusOut = (e: React.FocusEvent) => {
    if (!headerRef.current?.contains(e.relatedTarget as Node)) {
      focusInsideRef.current = false;
    }
  };

  const handleOverlayClose = useCallback(() => {
    setNavOverlayOpen(false);
  }, []);

  const handleMenuToggle = useCallback(() => {
    setNavOverlayOpen(prev => {
      if (!prev) setHidden(false);
      return !prev;
    });
  }, []);

  const handleSearchChange = useCallback((open: boolean) => {
    setSearchOpen(open);
    if (open) setHidden(false);
  }, []);

  return (
    <>
      <motion.header
        ref={headerRef}
        onFocusCapture={handleFocusIn}
        onBlurCapture={handleFocusOut}
        animate={{ y: hidden ? "-100%" : 0 }}
        transition={
          reduced
            ? { duration: 0 }
            : {
                type: "tween",
                ease: hidden ? EASING.in : EASING.out,
                duration: hidden ? DURATION.base : DURATION.medium,
              }
        }
        style={{ paddingInlineEnd: 'var(--nav-scrollbar-w, 0px)' }}
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ease-out ${
          isTransparent || isPill || navOverlayOpen ? "bg-transparent border-transparent" : "bg-surface border-b border-foreground/8"
        }`}
      >
        {/* Hero scrim — extends 10rem below viewport top so white nav text is legible on hero frames. */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-40 pointer-events-none -z-10 nav-hero-scrim transition-opacity duration-200 ${
            isTransparent ? "opacity-100" : "opacity-0"
          }`}
        />
        <HeaderBar
          locale={locale}
          altHref={altHref}
          isTransparent={isTransparent}
          isCondensed={isCondensed}
          isPill={isPill}
          navOpen={navOverlayOpen}
          onMenuOpen={handleMenuToggle}
          onSearchChange={handleSearchChange}
          menuTriggerRef={menuTriggerRef}
        />
      </motion.header>

      <AnimatePresence>
        {navOverlayOpen && (
          <FullScreenNav
            open={navOverlayOpen}
            onClose={handleOverlayClose}
            locale={locale}
            altHref={altHref}
            isCondensed={isCondensed}
            menuTriggerRef={menuTriggerRef}
          />
        )}
      </AnimatePresence>
    </>
  );
}
