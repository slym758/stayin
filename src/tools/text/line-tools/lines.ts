export interface LineOptions {
  trim: boolean;
  dropEmpty: boolean;
  dedupe: boolean;
  ignoreCase: boolean;
  sort: "none" | "az" | "za" | "length" | "reverse" | "shuffle";
}

export function processLines(text: string, o: LineOptions, locale = "en", random = Math.random): string {
  let lines = text.split(/\r?\n/);
  if (o.trim) lines = lines.map((l) => l.trim());
  if (o.dropEmpty) lines = lines.filter((l) => l.trim() !== "");
  if (o.dedupe) {
    const seen = new Set<string>();
    lines = lines.filter((l) => {
      const k = o.ignoreCase ? l.toLocaleLowerCase(locale) : l;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }
  const collator = new Intl.Collator(locale, { numeric: true, sensitivity: o.ignoreCase ? "base" : "variant" });
  switch (o.sort) {
    case "az": lines.sort(collator.compare); break;
    case "za": lines.sort((a, b) => collator.compare(b, a)); break;
    case "length": lines.sort((a, b) => a.length - b.length || collator.compare(a, b)); break;
    case "reverse": lines.reverse(); break;
    case "shuffle":
      for (let i = lines.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [lines[i], lines[j]] = [lines[j], lines[i]];
      }
  }
  return lines.join("\n");
}
