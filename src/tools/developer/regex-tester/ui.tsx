"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, ErrorNote, Output, TextArea, TextInput } from "@/components/tool/Panels";
import { Toggle } from "@/components/tool/controls";

const FLAGS = [
  ["g", { tr: "Tümü (g)", en: "Global (g)" }],
  ["i", { tr: "Büyük/küçük harf yok (i)", en: "Ignore case (i)" }],
  ["m", { tr: "Çok satır (m)", en: "Multiline (m)" }],
  ["s", { tr: "Nokta satır sonu da (s)", en: "Dot matches newline (s)" }],
  ["u", { tr: "Unicode (u)", en: "Unicode (u)" }],
  ["y", { tr: "Yapışkan (y)", en: "Sticky (y)" }],
] as const;
const CHEATS: [string, { tr: string; en: string }][] = [
  ["\\d \\w \\s", { tr: "rakam, kelime karakteri, boşluk", en: "digit, word char, whitespace" }],
  ["\\p{L}", { tr: "herhangi bir harf (u bayrağıyla; ç, ş dahil)", en: "any letter (with u; incl. é, ß)" }],
  [". * + ? {2,4}", { tr: "herhangi, 0+, 1+, 0-1, 2-4 kez", en: "any, 0+, 1+, 0-1, 2-4 times" }],
  ["^ $ \\b", { tr: "satır başı, satır sonu, kelime sınırı", en: "line start, line end, word boundary" }],
  ["(…) (?<ad>…) (?:…)", { tr: "grup, adlı grup, yakalamayan grup", en: "group, named group, non-capturing" }],
  ["[abc] [^abc] a|b", { tr: "kümeden biri, küme dışı, ya da", en: "one of, none of, either" }],
  ["(?=…) (?!…) (?<=…)", { tr: "ileri/geri bakış", en: "lookahead / lookbehind" }],
];
const COLORS = ["bg-[#f2dc9699]", "bg-[#b4d5f399]", "bg-[#aee0c899]", "bg-[#f3b3c599]"];

export default function RegexTester() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [pattern, setPattern] = useState("(?<yil>\\d{4})-(?<ay>\\d{2})-(?<gun>\\d{2})");
  const [flags, setFlags] = useState("gu");
  const [text, setText] = useState(tr ? "Sipariş 2026-03-14'te verildi, teslimat 2026-03-18.\nİade tarihi: 2026-04-01" : "Ordered on 2026-03-14, delivered 2026-03-18.\nReturn by: 2026-04-01");
  const [replace, setReplace] = useState("$<gun>.$<ay>.$<yil>");
  const [showReplace, setShowReplace] = useState(true);
  const p = useDeferredValue(pattern), t = useDeferredValue(text);

  const res = useMemo(() => {
    if (!p) return { ok: true as const, matches: [] as RegExpExecArray[], re: null };
    try {
      const re = new RegExp(p, flags);
      const matches: RegExpExecArray[] = [];
      if (flags.includes("g") || flags.includes("y")) {
        const r = new RegExp(p, flags.includes("g") ? flags : flags + "g");
        for (let m; (m = r.exec(t)) && matches.length < 5000; ) {
          matches.push(m);
          if (m[0] === "") r.lastIndex++;
        }
      } else {
        const m = re.exec(t);
        if (m) matches.push(m);
      }
      return { ok: true as const, matches, re };
    } catch (e) {
      return { ok: false as const, error: e instanceof Error ? e.message : String(e) };
    }
  }, [p, flags, t]);

  const highlighted = useMemo(() => {
    if (!res.ok || !res.matches.length) return [t];
    const out: React.ReactNode[] = [];
    let last = 0;
    res.matches.forEach((m, i) => {
      if (m.index > last) out.push(t.slice(last, m.index));
      out.push(<mark key={i} className={`rounded-sm text-inherit ${COLORS[i % COLORS.length]}`}>{m[0] || "∅"}</mark>);
      last = m.index + m[0].length;
    });
    out.push(t.slice(last));
    return out;
  }, [res, t]);

  const replaced = useMemo(() => {
    if (!res.ok || !res.re) return "";
    try { return t.replace(new RegExp(p, flags), replace.replace(/\\n/g, "\n").replace(/\\t/g, "\t")); } catch { return ""; }
  }, [res, p, flags, t, replace]);

  const toggle = (f: string) => setFlags((cur) => (cur.includes(f) ? cur.replace(f, "") : [...cur + f].sort((a, b) => "gimsuy".indexOf(a) - "gimsuy".indexOf(b)).join("")));
  const groupNames = res.ok && res.matches[0]?.groups ? Object.keys(res.matches[0].groups) : [];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <TextInput label={tr ? "Düzenli ifade" : "Pattern"} value={pattern} onChange={setPattern} invalid={!res.ok} placeholder="\\d+" />
        <div className="font-mono text-lg">/{flags}</div>
      </div>
      <div className="flex flex-wrap gap-x-4">
        {FLAGS.map(([f, l]) => <Toggle key={f} label={l[locale]} checked={flags.includes(f)} onChange={() => toggle(f)} />)}
      </div>
      {!res.ok && <ErrorNote>{res.error}</ErrorNote>}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <TextArea label={tr ? "Test metni" : "Test text"} value={text} onChange={setText} rows={8} mono={false} />
        <div>
          <p className="mb-1 text-sm font-medium" aria-live="polite">
            {res.ok ? (tr ? `${res.matches.length} eşleşme` : `${res.matches.length} match${res.matches.length === 1 ? "" : "es"}`) : "—"}
          </p>
          <div className="min-h-48 rounded-[12px] border-[1.5px] border-ink bg-chalk p-3 text-sm leading-relaxed whitespace-pre-wrap break-words">{highlighted}</div>
        </div>
      </div>
      {res.ok && res.matches.length > 0 && (
        <Box title={tr ? "Eşleşmeler ve gruplar" : "Matches and groups"}>
          <div className="max-h-80 overflow-auto">
            <table className="w-full text-left font-mono text-sm">
              <thead className="text-graphite">
                <tr>
                  <th className="py-1 pe-3">#</th>
                  <th className="py-1 pe-3">{tr ? "Konum" : "Index"}</th>
                  <th className="py-1 pe-3">{tr ? "Eşleşme" : "Match"}</th>
                  {res.matches[0].slice(1).map((_, i) => <th key={i} className="py-1 pe-3">${i + 1}{groupNames[i] ? ` ${groupNames[i]}` : ""}</th>)}
                </tr>
              </thead>
              <tbody>
                {res.matches.slice(0, 500).map((m, i) => (
                  <tr key={i} className="border-t border-ink/15">
                    <td className="py-1 pe-3">{i + 1}</td>
                    <td className="py-1 pe-3">{m.index}</td>
                    <td className="py-1 pe-3 break-all">{m[0]}</td>
                    {m.slice(1).map((g, j) => <td key={j} className="py-1 pe-3 break-all">{g ?? "—"}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Box>
      )}
      <Toggle label={tr ? "Değiştirme önizlemesi" : "Replace preview"} checked={showReplace} onChange={setShowReplace} />
      {showReplace && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <TextInput label={tr ? "Yerine koy ($1, $<ad>, \\n)" : "Replace with ($1, $<name>, \\n)"} value={replace} onChange={setReplace} />
          <Output label={tr ? "Sonuç" : "Result"} value={replaced} rows={4} />
        </div>
      )}
      <Box title={tr ? "Kısa hatırlatma" : "Cheat sheet"}>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          {CHEATS.map(([k, v]) => (
            <div key={k} className="flex gap-3"><dt className="w-40 shrink-0 font-mono">{k}</dt><dd className="text-graphite">{v[locale]}</dd></div>
          ))}
        </dl>
      </Box>
    </div>
  );
}
