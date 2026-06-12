"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import PersonCard from "../PersonCard";
import Grid from "../primitives/Grid";
import { transitions } from "@/lib/motion";

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const headerListV = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const headerItemV = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

interface Person {
  id: string;
  name: string;
  role: string;
  bio?: string;
  href?: string;
  imageSrc?: string;
}

interface Group {
  id: string;
  label: string;
  people: Person[];
}

interface LeadershipGridProps {
  header?: { eyebrow?: string; title: string; body?: string };
  groups: Group[];
  ctaLabel?: string;
}

export default function LeadershipGrid({
  header,
  groups,
  ctaLabel = "View profile",
}: LeadershipGridProps) {
  const [openGroups, setOpenGroups] = useState<Set<string>>(
    () => new Set(groups.map((g) => g.id)),
  );
  const reduced = useReducedMotion();

  const toggle = (id: string) => {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="page-x section-y-md" aria-label={header?.eyebrow ?? undefined}>
      {/* ── Header: title left + body right ─────────────────── */}
      {header && (
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 mb-16"
          variants={headerListV}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          <motion.div variants={reduced ? {} : headerItemV} className="flex flex-col gap-3">
            {header.eyebrow && (
              <p className="text-body-md font-light text-foreground-muted">{header.eyebrow}</p>
            )}
            <h2 className="text-display-1 text-foreground">{header.title}</h2>
          </motion.div>
          <motion.div variants={reduced ? {} : headerItemV}>
            {header.body && (
              <p className="text-body-lg font-light text-foreground-muted lg:self-end">
                {header.body}
              </p>
            )}
            {/* ── Accordion groups ─────────────────────────────────── */}
            <div className="flex flex-col">
              {groups.map((group) => {
                const isOpen = openGroups.has(group.id);

                return (
                  <div key={group.id}>
                    {/* Group label row: label | line | toggle */}
                    <button
                      type="button"
                      onClick={() => toggle(group.id)}
                      aria-expanded={isOpen}
                      aria-controls={`group-panel-${group.id}`}
                      className="w-full flex items-center gap-4 py-6 border-b border-divider group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset justify-between"
                    >
                      <span className="text-heading-1 font-medium text-foreground whitespace-nowrap">
                        {group.label}
                      </span>

                      {/* Expanding line */}
                      {/* <span
                        className="flex-1 h-px bg-divider"
                        aria-hidden="true"
                      /> */}

                      {/* Toggle icon */}
                      {isOpen ? (
                        /* Open state: bare dash, no circle */
                        <span
                          aria-hidden="true"
                          className="flex-none text-body-lg font-light text-foreground-subtle w-8 h-8 flex items-center justify-center"
                        >
                          —
                        </span>
                      ) : (
                        /* Closed state: blue filled circle with + */
                        <span
                          aria-hidden="true"
                          className="flex-none w-8 h-8 rounded-full bg-brand flex items-center justify-center text-surface text-body-md font-medium"
                        >
                          +
                        </span>
                      )}
                    </button>

                    {/* Accordion panel */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`group-panel-${group.id}`}
                          role="region"
                          aria-label={group.label}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            transition: reduced
                              ? { duration: 0 }
                              : transitions.reveal,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: reduced
                              ? { duration: 0 }
                              : transitions.exit,
                          }}
                          className="overflow-hidden"
                        >
                          <Grid
                            cols={1}
                            mdCols={2}
                            lgCols={3}
                            gap={8}
                            className="py-8"
                          >
                            {group.people.map((person) => (
                              <PersonCard
                                key={person.id}
                                name={person.name}
                                role={person.role}
                                href={person.href}
                                ctaLabel={ctaLabel}
                                imageSrc={person.imageSrc}
                              />
                            ))}
                          </Grid>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* Bottom border */}
              <div className="border-t border-divider" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
