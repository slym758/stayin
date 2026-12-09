"use client";

import { useEffect } from "react";
import { useI18n } from "@/i18n/client";

/** Remember the last language so "/" sends returning visitors back to it. */
export function LocaleMemory() {
  const { locale } = useI18n();
  useEffect(() => {
    try {
      localStorage.setItem("stayin:locale", locale);
    } catch {
      /* storage blocked */
    }
  }, [locale]);
  return null;
}
