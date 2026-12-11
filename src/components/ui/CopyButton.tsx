"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { Button } from "./Button";

/** Copies text and confirms for a moment. */
export function CopyButton({
  text,
  disabled,
  compact,
}: {
  text: string;
  disabled?: boolean;
  /** Icon only, for tight spots like swatches. */ compact?: boolean;
}) {
  const { t } = useI18n();
  const [done, setDone] = useState(false);
  return (
    <Button
      className={compact ? "min-h-8! px-2!" : ""}
      aria-label={
        compact ? (done ? t.common.copied : t.common.copy) : undefined
      }
      disabled={disabled || !text}
      onClick={() => {
        void navigator.clipboard.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        });
      }}
    >
      {done ? (
        <Check size={16} aria-hidden="true" />
      ) : (
        <Copy size={16} aria-hidden="true" />
      )}
      {!compact && (done ? t.common.copied : t.common.copy)}
    </Button>
  );
}
