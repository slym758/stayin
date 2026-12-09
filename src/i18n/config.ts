/**
 * Supported locales. Adding a language means: add it here, add a
 * dictionary in ./dictionaries, and fill `Localized` fields in every
 * tool and category (the registry test fails until they are filled).
 */
export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** A value that exists once per supported language. */
export type Localized<T = string> = Record<Locale, T>;

/** Pick the best supported locale from a list like navigator.languages. */
export function matchLocale(preferred: readonly string[]): Locale {
  for (const tag of preferred) {
    const base = tag.toLowerCase().split("-")[0];
    if (isLocale(base)) return base;
  }
  return defaultLocale;
}
