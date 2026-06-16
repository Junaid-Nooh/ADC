"use client";

import { useRef } from "react";

interface Item {
  id: string;
  label: string;
}

export interface PromptInputProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  placeholder: string;
  inputLabel: string;
  examples?: Item[];
  enterHint?: string;
  submitLabel?: string;
  tone?: "dark" | "light";
}

const TONES = {
  dark: {
    wrapper: "border-surface/25 focus-within:border-brand",
    // Icon brightens with the underline when the field activates
    icon: "text-surface/40 group-focus-within:text-brand transition-colors duration-200",
    input: "text-surface placeholder:text-surface/60",
    example: "text-surface/50 hover:text-surface/80",
    hint: "text-surface/40",
    kbd: "border-surface/25 bg-surface/10 text-surface/50",
  },
  light: {
    wrapper: "border-divider focus-within:border-brand",
    icon: "text-foreground-subtle group-focus-within:text-brand transition-colors duration-200",
    input: "text-foreground placeholder:text-foreground-placeholder",
    example: "text-foreground-muted hover:text-foreground",
    hint: "text-foreground-subtle",
    kbd: "border-divider bg-page text-foreground-muted",
  },
};

export default function PromptInput({
  id = "prompt-input",
  value,
  onChange,
  onSubmit,
  placeholder,
  inputLabel,
  examples = [],
  enterHint,
  submitLabel,
  tone = "dark",
}: PromptInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const t = TONES[tone];
  const hasValue = value.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const handleExampleClick = (label: string) => {
    onChange(label);
    inputRef.current?.focus();
  };

  return (
    <form role="search" onSubmit={handleSubmit} className="w-full">
      <label className="sr-only" htmlFor={id}>
        {inputLabel}
      </label>

      {/* `group` lets the icon track focus-within from the wrapper.
          The wrapper owns the bottom rule + focus state; the input never shows a ring. */}
      <div
        className={`group flex items-center gap-3 border-b pb-3 transition-colors duration-200 ${t.wrapper}`}
      >
        {/* Search icon — affordance only, brightens with the active state */}
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          className={`shrink-0 ${t.icon}`}
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.2-3.2" />
        </svg>

        <input
          ref={inputRef}
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className={`flex-1 bg-transparent focus:outline-none caret-brand
            text-display-3 md:text-display-2 font-light tracking-tight
            ${t.input}`}
        />
      </div>

      {(examples.length > 0 || enterHint) && (
        <div className="flex items-center justify-between mt-4 gap-4 flex-wrap">
          {examples.length > 0 && (
            <div className="flex items-center gap-4 flex-wrap">
              {examples.map((ex, i) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => handleExampleClick(ex.label)}
                  className={`text-body-sm transition-colors duration-200 min-h-[44px]
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2
                    ${i >= 2 ? "hidden sm:block" : ""}
                    ${t.example}`}
                >
                  {ex.label}
                </button>
              ))}
            </div>
          )}

          {/* Progressive mobile submit — appears after typing, hidden on desktop.
              Only renders when submitLabel is provided; icon-only button has no accessible name. */}
          {hasValue && submitLabel && (
            <button
              type="submit"
              className={`flex sm:hidden items-center gap-1.5 text-body-sm ms-auto min-h-[44px]
                transition-colors duration-200 font-medium
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2
                ${t.example}`}
            >
              {submitLabel}
              <svg
                width={12}
                height={12}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="rtl:rotate-180"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Desktop keyboard hint */}
          {enterHint && (
            <span
              className={`hidden sm:flex items-center gap-1.5 text-ui-md ms-auto ${t.hint}`}
            >
              <kbd
                className={`inline-flex items-center justify-center px-1.5 py-0.5 rounded text-ui-md font-mono border ${t.kbd}`}
              >
                ⏎
              </kbd>
              {enterHint}
            </span>
          )}
        </div>
      )}
    </form>
  );
}
