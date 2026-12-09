"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { Button } from "./Button";

/** Copies text and confirms for a moment. */
export function CopyButton({ text, disabled }: { text: string; disabled?: boolean }) {
  const { t } = useI18n();
  const [done, setDone] = useState(false);
  return (
    <Button
      disabled={disabled || !text}
      onClick={() => {
        void navigator.clipboard.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        });
      }}
    >
      {done ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      {done ? t.common.copied : t.common.copy}
    </Button>
  );
}
