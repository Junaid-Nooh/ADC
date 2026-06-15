/**
 * @deprecated Superseded by FullScreenNav.tsx (nav refactor).
 * Dead code — no longer imported. Remove in cleanup pass.
 */
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { transitions } from "@/lib/motion";
import Button from "@/components/Button";
import NavIconButton from "@/components/primitives/NavIconButton";
import { buildNavItems } from "./NavConfig";

interface MobileMenuProps {
  isTransparent: boolean;
  locale: string;
  altHref: string;
  onOpenChange?: (open: boolean) => void;
}

function HamburgerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 5H17M3 10H17M3 15H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 13L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ChevronDownIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

function useFocusTrap(ref: React.RefObject<HTMLDivElement | null>, active: boolean) {
  useEffect(() => {
    if (!active || !ref.current) return;
    const el = ref.current;
    const getFocusable = () => Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE));
    getFocusable()[0]?.focus();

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
  }, [active, ref]);
}

export default function MobileMenu({ isTransparent, locale, altHref, onOpenChange }: MobileMenuProps) {
  const t = useTranslations("nav");
  const router = useRouter();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => { onOpenChange?.(open); }, [open, onOpenChange]);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  useFocusTrap(panelRef, open);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const rawItems = useMemo(() => buildNavItems(locale), [locale]);

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleClose = () => setOpen(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    handleClose();
    setSearchQuery("");
    router.push(`/${locale}/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const iconVariant = isTransparent ? "ghost-dark" : "ghost";

  return (
    <>
      <NavIconButton
        onClick={() => setOpen(true)}
        ariaLabel={t("openMenu")}
        variant={iconVariant}
      >
        <HamburgerIcon />
      </NavIconButton>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1, transition: reduced ? { duration: 0 } : transitions.base }}
              exit={{ opacity: 0, transition: reduced ? { duration: 0 } : transitions.exit }}
              className="fixed inset-0 bg-scrim-40 z-40"
              onClick={handleClose}
              aria-hidden="true"
            />

            {/* Panel */}
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={t("openMenu")}
              initial={reduced ? false : { x: "100%" }}
              animate={{ x: 0, transition: reduced ? { duration: 0 } : transitions.drawer }}
              exit={{ x: "100%", transition: reduced ? { duration: 0 } : transitions.exit }}
              className="fixed inset-y-0 end-0 w-full max-w-sm bg-surface z-50 flex flex-col overflow-y-auto shadow-card-hover"
            >
              {/* Top bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-divider">
                <Link href={`/${locale}`} onClick={handleClose}>
                  <Image src="/svg/logo-color.svg" alt="ADCCI" width={120} height={30} className="h-8 w-auto" />
                </Link>
                <NavIconButton onClick={handleClose} ariaLabel={t("closeMenu")} variant="bordered">
                  <CloseIcon />
                </NavIconButton>
              </div>

              {/* CTA */}
              <div className="px-6 pt-6 pb-4">
                <Button variant="brand" size="sm" href={`/${locale}/membership`} onClick={handleClose} className="w-full">
                  {t("becomeMember")}
                </Button>
              </div>

              {/* Search */}
              <div className="px-6 pb-4">
                <form onSubmit={handleSearch} className="flex items-center gap-2 border-b border-divider pb-2">
                  <SearchIcon />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t("searchPlaceholder")}
                    className="flex-1 text-body-sm bg-transparent outline-none text-foreground placeholder:text-foreground-subtle"
                    aria-label={t("searchAriaLabel")}
                  />
                </form>
              </div>

              {/* Nav accordion */}
              <nav aria-label={t("primaryNavAriaLabel")} className="flex-1 px-6 pb-6">
                {rawItems.map((item) => {
                  const isGroupOpen = !!openGroups[item.id];

                  return (
                    <div key={item.id} className="border-b border-divider">
                      <button
                        type="button"
                        onClick={() => toggleGroup(item.id)}
                        aria-expanded={isGroupOpen}
                        className="flex w-full items-center justify-between py-4 text-body-md font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
                      >
                        <span>{t(item.labelKey as Parameters<typeof t>[0])}</span>
                        <ChevronDownIcon open={isGroupOpen} />
                      </button>

                      <AnimatePresence initial={false}>
                        {isGroupOpen && (
                          <motion.div
                            initial={reduced ? false : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1, transition: reduced ? { duration: 0 } : transitions.reveal }}
                            exit={{ height: 0, opacity: 0, transition: reduced ? { duration: 0 } : transitions.exit }}
                            className="overflow-hidden"
                          >
                            <div className="pb-4 flex flex-col gap-0.5">
                              {item.groups.map((group, gi) => {
                                const hasLinks = group.links.length > 0;
                                // Groups with no links but a headingHref become a standalone link row
                                if (!hasLinks && !group.headingKey) return null;
                                return (
                                  <div key={gi}>
                                    {group.headingKey && (
                                      hasLinks ? (
                                        <span className="block pt-3 pb-1 ps-2 text-ui-sm font-medium text-foreground-subtle">
                                          {t(group.headingKey as Parameters<typeof t>[0])}
                                        </span>
                                      ) : group.headingHref ? (
                                        <Link
                                          href={group.headingHref}
                                          onClick={handleClose}
                                          className="block py-2.5 ps-2 text-body-sm font-medium text-foreground-muted hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
                                        >
                                          {t(group.headingKey as Parameters<typeof t>[0])}
                                        </Link>
                                      ) : null
                                    )}
                                    {hasLinks && (
                                      <ul className="flex flex-col gap-0.5">
                                        {group.links.map((link) => (
                                          <li key={link.href + link.labelKey}>
                                            <Link
                                              href={link.href}
                                              onClick={handleClose}
                                              className="block py-2.5 ps-2 text-body-sm text-foreground-muted hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
                                            >
                                              {t(link.labelKey as Parameters<typeof t>[0])}
                                            </Link>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </nav>

              {/* Bottom utility links */}
              <div className="px-6 py-6 border-t border-divider flex flex-col gap-4">
                <Link
                  href="/member-portal"
                  className="text-body-sm text-foreground-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
                >
                  {t("login")}
                </Link>
                <Link
                  href={altHref}
                  className="text-body-sm text-foreground-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
                >
                  {t("language")}
                </Link>
                <Link
                  href={`/${locale}/contact`}
                  onClick={handleClose}
                  className="text-body-sm text-foreground-subtle hover:text-foreground-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
                >
                  {t("mobile.getInTouch")}
                </Link>
                <Link
                  href={`/${locale}/faq`}
                  onClick={handleClose}
                  className="text-body-sm text-foreground-subtle hover:text-foreground-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
                >
                  {t("mobile.faq")}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
