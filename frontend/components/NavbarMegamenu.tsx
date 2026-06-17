"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { EASING, DURATION } from "@/lib/motion";
import DesktopNav from "./nav/DesktopNav";

const HIDE_THRESHOLD  = 120; // px — full-nav hide/reveal kicks in past this point
const STRIP_THRESHOLD = 40;  // px — utility strip collapses past this point
const DELTA = 5;             // directional dead-zone to suppress micro-scroll jitter

export default function NavbarMegamenu() {
  const locale = useLocale();
  const pathname = usePathname();
  const reduced = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [stripHidden, setStripHidden] = useState(false);

  const isHomepage = pathname === `/${locale}`;
  const isTransparent = isHomepage && !scrolled && !panelOpen && !searchOpen;

  const altLocale = locale === "en" ? "ar" : "en";
  const base = pathname ?? `/${locale}`;
  const altHref = base.startsWith(`/${locale}`) ? `/${altLocale}${base.slice(locale.length + 1)}` : base;

  // Refs so the scroll handler reads current values without recreating on every state change
  const lastScrollYRef   = useRef(0);
  const panelOpenRef     = useRef(false);
  const searchOpenRef    = useRef(false);
  const mobileOpenRef    = useRef(false);
  const focusInsideRef   = useRef(false);
  const headerRef        = useRef<HTMLElement>(null);

  useEffect(() => { panelOpenRef.current  = panelOpen;      }, [panelOpen]);
  useEffect(() => { searchOpenRef.current = searchOpen;     }, [searchOpen]);
  useEffect(() => { mobileOpenRef.current = mobileMenuOpen; }, [mobileMenuOpen]);

  // Scroll handler — runs once; refs supply dynamic blocking conditions
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScrollYRef.current;

      if (isHomepage) setScrolled(y > 80);

      const blocked =
        panelOpenRef.current  ||
        searchOpenRef.current ||
        mobileOpenRef.current ||
        focusInsideRef.current;

      if (!blocked) {
        if (y <= HIDE_THRESHOLD)       setHidden(false);
        else if (Math.abs(dy) > DELTA) setHidden(dy > 0);

        if (y <= STRIP_THRESHOLD)      setStripHidden(false);
        else if (Math.abs(dy) > DELTA) setStripHidden(dy > 0);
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

  const handlePanelChange = useCallback((open: boolean) => {
    setPanelOpen(open);
    if (open) { setHidden(false); setStripHidden(false); }
  }, []);
  const handleSearchChange = useCallback((open: boolean) => {
    setSearchOpen(open);
    if (open) setHidden(false);
  }, []);
  const handleMobileMenuChange = useCallback((open: boolean) => {
    setMobileMenuOpen(open);
    if (open) setHidden(false);
  }, []);

  return (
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
      className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-200 ${
        isTransparent ? "bg-transparent border-transparent" : "bg-surface border-foreground/8"
      }`}
    >
      {/* Hero scrim — extends 10rem below viewport top so white nav text is legible on any hero
          frame. Only visible in the transparent/over-hero state. */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-40 pointer-events-none -z-10 nav-hero-scrim transition-opacity duration-200 ${
          isTransparent ? "opacity-100" : "opacity-0"
        }`}
      />
      <DesktopNav
        isTransparent={isTransparent}
        locale={locale}
        altHref={altHref}
        stripHidden={stripHidden}
        onPanelChange={handlePanelChange}
        onSearchChange={handleSearchChange}
        onMobileMenuChange={handleMobileMenuChange}
      />
    </motion.header>
  );
}
