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
  examples: Item[];
  enterHint: string;
  submitLabel?: string;
}

export default function AISearchBar({
  placeholder,
  inputLabel,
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
      examples={examples}
      enterHint={enterHint}
      submitLabel={submitLabel}
      tone="dark"
    />
  );
}
