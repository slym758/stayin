"use client";

import { useEffect } from "react";
import { matchLocale } from "@/i18n/config";

export function LocaleRedirect() {
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("stayin:locale");
    } catch {
      /* storage blocked */
    }
    const locale = matchLocale(saved ? [saved] : navigator.languages);
    window.location.replace(`/${locale}/`);
  }, []);
  return null;
}
