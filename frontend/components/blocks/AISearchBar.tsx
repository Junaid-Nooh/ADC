"use client";

import { useState } from "react";
import PromptInput from "@/components/primitives/PromptInput";

interface Item {
  id: string;
  label: string;
}

export interface AISearchBarProps {
  placeholder: string;
  inputLabel: string;
  /** When provided, renders the hero prefix-mode row. */
  prefix?: string;
  /** Strings to cycle through in the typewriter placeholder (prefix mode only). */
  typewriterStrings?: string[];
  examples?: Item[];
  enterHint?: string;
  submitLabel?: string;
}

export default function AISearchBar({
  placeholder,
  inputLabel,
  prefix,
  typewriterStrings,
  examples,
  enterHint,
  submitLabel,
}: AISearchBarProps) {
  const [term, setTerm] = useState("");
  const [pending, setPending] = useState(false);

  // TODO(wiring): wire to /[locale]/search or an AI endpoint.
  const handleSubmit = () => {
    if (!term.trim() || pending) return;
    setPending(true);
    setTimeout(() => setPending(false), 1500);
  };

  return (
    <PromptInput
      id="ai-prompt-input"
      value={term}
      onChange={setTerm}
      onSubmit={handleSubmit}
      placeholder={placeholder}
      inputLabel={inputLabel}
      prefix={prefix}
      typewriterStrings={typewriterStrings}
      examples={examples}
      enterHint={enterHint}
      submitLabel={submitLabel}
      tone="dark"
    />
  );
}
