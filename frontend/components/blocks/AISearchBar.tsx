"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

// ── Types ──────────────────────────────────────────────────────────────────

interface Item {
  id: string;
  label: string;
}

export interface AISearchBarProps {
  searchPlaceholder: string;
  searchAriaLabel: string;
  sendAriaLabel: string;
  suggestions: Item[];
  chips: Item[];
}

// ── Constants ──────────────────────────────────────────────────────────────

const TYPE_MS = 42;
const DELETE_MS = 22;
const PAUSE_END_MS = 1700;
const PAUSE_NEXT_MS = 260;
const PAUSE_IDLE_MS = 400;

// ── useTypewriter ──────────────────────────────────────────────────────────
// Cycles through `questions` char by char; pauses when `live` is true.
// questions must be a STABLE array reference (memoized by caller).

function useTypewriter(
  questions: string[],
  live: boolean,
  reduced: boolean | null,
): string {
  const [displayText, setDisplayText] = useState(questions[0] ?? "");
  const stateRef = useRef({ qi: 0, ci: 0, deleting: false });

  const tick = useCallback(() => {
    if (live) return PAUSE_IDLE_MS;

    const s = stateRef.current;
    const q = questions[s.qi] ?? "";

    if (!s.deleting) {
      s.ci += 1;
      setDisplayText(q.slice(0, s.ci));
      if (s.ci >= q.length) {
        s.deleting = true;
        return PAUSE_END_MS;
      }
      return TYPE_MS;
    } else {
      s.ci -= 1;
      setDisplayText(q.slice(0, s.ci));
      if (s.ci <= 0) {
        s.deleting = false;
        s.qi = (s.qi + 1) % questions.length;
        return PAUSE_NEXT_MS;
      }
      return DELETE_MS;
    }
  }, [questions, live]);

  useEffect(() => {
    if (reduced || questions.length === 0) return;
    let id: ReturnType<typeof setTimeout>;
    const schedule = () => {
      const delay = tick();
      id = setTimeout(schedule, delay);
    };
    id = setTimeout(schedule, PAUSE_NEXT_MS);
    return () => clearTimeout(id);
  }, [tick, reduced, questions.length]);

  return displayText;
}

// ── Component ──────────────────────────────────────────────────────────────

export default function AISearchBar({
  searchPlaceholder,
  searchAriaLabel,
  sendAriaLabel,
  suggestions,
  chips,
}: AISearchBarProps) {
  const [term, setTerm] = useState("");
  const [isLive, setIsLive] = useState(false);
  const [pending, setPending] = useState(false);
  const reduced = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);

  const questionLabels = useMemo(
    () => suggestions.map((s) => s.label),
    [suggestions],
  );

  const displayText = useTypewriter(questionLabels, isLive, reduced);

  const handleFocus = () => setIsLive(true);
  const handleBlur = () => { if (!term) setIsLive(false); };
  const handleChange = (value: string) => {
    setTerm(value);
    if (value) setIsLive(true);
  };

  const handleChip = (chip: Item) => {
    setTerm(chip.label);
    setIsLive(true);
    inputRef.current?.focus();
  };

  // TODO(wiring): wire to /[locale]/search or an AI endpoint.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!term.trim() || pending) return;
    setPending(true);
    setTimeout(() => setPending(false), 1500);
  };

  return (
    <div className="flex flex-col gap-4">

      {/* Frosted-glass pill — Option B: dissolved into the hero photo */}
      <form
        role="search"
        onSubmit={handleSubmit}
        className="flex items-center gap-2.5 ps-6 pe-2.5 py-2.5 bg-glass-22 backdrop-blur-section rounded-pill border border-surface/25 transition-colors duration-200 focus-within:border-surface/50"
      >
        {/* Search icon */}
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          className="shrink-0 text-surface/60"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.2-3.2" />
        </svg>

        {/* Input + ghost overlay */}
        <div className="relative flex-1 min-w-0 h-7">
          {/* Ghost — typewriter display, yields on focus/type */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 pointer-events-none flex items-center transition-opacity duration-200 ${
              isLive ? "opacity-0" : "opacity-100"
            }`}
          >
            <span className="text-body-md text-surface/70 whitespace-nowrap overflow-hidden">
              {displayText}
            </span>
            {/* Blinking caret — 2px wide, arbitrary values intentional for sub-grid decorative element;
                continuous loop linear exception per animation rules (@/lib/motion) */}
            <motion.span
              animate={reduced ? {} : { opacity: [1, 1, 0, 0] }}
              transition={{
                duration: 1.05,
                times: [0, 0.4999, 0.5, 1],
                repeat: Infinity,
                ease: "linear",
              }}
              className="inline-block shrink-0 w-[2px] h-[19px] bg-brand rounded-sm ms-px"
            />
          </div>

          {/* Real accessible input */}
          <label className="sr-only" htmlFor="ai-search-input">
            {searchAriaLabel}
          </label>
          <input
            ref={inputRef}
            id="ai-search-input"
            type="search"
            value={term}
            onChange={(e) => handleChange(e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={isLive ? searchPlaceholder : ""}
            aria-label={searchAriaLabel}
            autoComplete="off"
            className="absolute inset-0 w-full h-full bg-transparent outline-none text-body-md text-surface caret-brand placeholder:text-surface/50"
          />
        </div>

        {/* Circular submit — brand blue fill, white arrow */}
        <button
          type="submit"
          disabled={pending}
          aria-label={sendAriaLabel}
          className="shrink-0 w-12 h-12 rounded-full bg-brand text-surface flex items-center justify-center transition-colors hover:bg-brand-accent disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          <svg
            width={20}
            height={20}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 19V5" />
            <path d="m5 12 7-7 7 7" />
          </svg>
        </button>
      </form>

      {/* Ghost chips — sit on the hero beneath the pill */}
      {chips.length > 0 && (
        <div className="flex flex-wrap gap-2.5">
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => handleChip(chip)}
              className="text-body-sm text-surface py-2.5 px-4 rounded-pill bg-surface/10 border border-surface/20 hover:bg-surface/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

    </div>
  );
}
