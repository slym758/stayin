import type { Locale } from "./config";
import { tr } from "./dictionaries/tr";
import { en } from "./dictionaries/en";

/** Turkish is the source dictionary; every other language must match its shape. */
export type Dictionary = typeof tr;

const dictionaries: Record<Locale, Dictionary> = { tr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Fill `{name}` placeholders: format("{n} tools", { n: 4 }) → "4 tools". */
export function format(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(values[key] ?? `{${key}}`),
  );
}
