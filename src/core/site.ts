import type { Metadata } from "next";
import { locales, defaultLocale, type Locale } from "@/i18n/config";

/** Public address of the site; override per environment with NEXT_PUBLIC_SITE_URL. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://stayin.tools").replace(/\/$/, "");

/** hreflang alternates for a page that exists in every language. */
export function alternates(pathFor: (l: Locale) => string, current: Locale): Metadata["alternates"] {
  return {
    canonical: `${siteUrl}${pathFor(current)}`,
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}${pathFor(l)}`])),
      "x-default": `${siteUrl}${pathFor(defaultLocale)}`,
    },
  };
}
