"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { transitions } from "@/lib/motion";
import type { NavGroupTranslated, NavRailTranslated } from "./NavConfig";

interface MegaPanelProps {
  id: string;
  label: string;
  groups: NavGroupTranslated[];
  rail?: NavRailTranslated;
  wide?: boolean;
  onLinkClick: () => void;
}

export default function MegaPanel({ id, label, groups, rail, wide, onLinkClick }: MegaPanelProps) {
  const reduced = useReducedMotion();
  const visibleGroups = groups.filter((g) => g.links.length > 0);

  return (
    <motion.div
      id={`nav-panel-${id}`}
      role="region"
      aria-label={label}
      initial={reduced ? false : { opacity: 0, y: -8, scale: 0.98 }}
      animate={{
        opacity: 1, y: 0, scale: 1,
        transition: reduced ? { duration: 0 } : transitions.panel,
      }}
      exit={{
        opacity: 0, y: -4,
        transition: reduced ? { duration: 0 } : transitions.exit,
      }}
      className={`pointer-events-auto flex flex-wrap xl:flex-nowrap xl:w-max bg-surface rounded-media shadow-card-hover ring-1 ring-foreground/5 overflow-hidden ${wide ? "max-w-[min(95vw,1280px)]" : "max-w-[min(95vw,1100px)]"}`}
    >
      {/* Link columns */}
      <div className="flex flex-wrap xl:flex-nowrap gap-8 p-8">
        {visibleGroups.map((group, gi) => (
          <div key={gi} className="flex flex-col gap-3 min-w-[120px]">
            {group.heading && (
              group.headingHref ? (
                <Link
                  href={group.headingHref}
                  onClick={onLinkClick}
                  className="text-ui-sm font-semibold text-foreground-subtle uppercase tracking-widest hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
                >
                  {group.heading}
                </Link>
              ) : (
                <p className="text-ui-sm font-semibold text-foreground-subtle uppercase tracking-widest">
                  {group.heading}
                </p>
              )
            )}
            <ul className="flex flex-col gap-0.5">
              {group.links.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    onClick={onLinkClick}
                    className="group block px-2 py-2 -mx-2 rounded-sm hover:bg-scrim-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  >
                    <span className="block text-body-sm font-medium text-foreground-muted group-hover:text-foreground transition-colors">
                      {link.label}
                    </span>
                    {link.desc && (
                      <span className="block text-ui-sm text-foreground-subtle mt-0.5">
                        {link.desc}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Feature rail */}
      {rail && (
        <div className="w-full xl:w-72 shrink-0 bg-scrim-5 pt-8 pb-6 px-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <span className="text-ui-sm font-semibold text-brand uppercase tracking-widest">
              {rail.kicker}
            </span>
            <div className="flex flex-col gap-2">
              <p className="text-heading-1">{rail.title}</p>
              <p className="text-body-sm text-foreground-muted">{rail.body}</p>
            </div>
          </div>
          <Link
            href={rail.href}
            onClick={onLinkClick}
            className="inline-flex items-center gap-1.5 text-body-sm text-brand font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm self-start"
          >
            {rail.linkLabel}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="rtl:rotate-180">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      )}
    </motion.div>
  );
}
