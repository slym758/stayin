"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, ErrorNote, Output, TextInput } from "@/components/tool/Panels";

const FIELDS = [
  ["utm_source", { tr: "Kaynak (utm_source) *", en: "Source (utm_source) *" }, "newsletter"],
  ["utm_medium", { tr: "Ortam (utm_medium)", en: "Medium (utm_medium)" }, "email"],
  ["utm_campaign", { tr: "Kampanya (utm_campaign)", en: "Campaign (utm_campaign)" }, "kis-indirimi"],
  ["utm_term", { tr: "Anahtar kelime (utm_term)", en: "Term (utm_term)" }, ""],
  ["utm_content", { tr: "İçerik (utm_content)", en: "Content (utm_content)" }, ""],
  ["utm_id", { tr: "Kampanya kimliği (utm_id)", en: "Campaign ID (utm_id)" }, ""],
] as const;
const PRESETS: [string, Record<string, string>][] = [
  ["Instagram", { utm_source: "instagram", utm_medium: "social" }],
  ["Facebook", { utm_source: "facebook", utm_medium: "social" }],
  ["LinkedIn", { utm_source: "linkedin", utm_medium: "social" }],
  ["X", { utm_source: "x", utm_medium: "social" }],
  ["Google Ads", { utm_source: "google", utm_medium: "cpc" }],
  ["E-posta", { utm_source: "newsletter", utm_medium: "email" }],
  ["QR", { utm_source: "qr", utm_medium: "print" }],
];

export default function UtmBuilder() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [url, setUrl] = useState("https://ornek.com/urunler");
  const [vals, setVals] = useState<Record<string, string>>(Object.fromEntries(FIELDS.map(([k, , v]) => [k, v])));
  const [lower, setLower] = useState(true);
  let out = "", err = "";
  try {
    const u = new URL(url.trim());
    for (const [k] of FIELDS) {
      u.searchParams.delete(k);
      let v = vals[k].trim();
      if (lower) v = v.toLocaleLowerCase("en").replace(/\s+/g, "-");
      if (v) u.searchParams.set(k, v);
    }
    out = u.toString();
  } catch {
    err = tr ? "Geçerli bir adres yaz (https:// ile başlamalı)." : "Enter a valid URL (starting with https://).";
  }
  if (!err && !vals.utm_source.trim()) err = tr ? "utm_source zorunludur; kampanyalar onsuz raporlanmaz." : "utm_source is required; campaigns are not reported without it.";

  return (
    <div className="space-y-4">
      <TextInput label={tr ? "Hedef adres" : "Destination URL"} value={url} onChange={setUrl} />
      <div className="flex flex-wrap gap-2">
        {PRESETS.map(([n, p]) => <button key={n} type="button" onClick={() => setVals((v) => ({ ...v, ...p }))} className="rounded-full border-[1.5px] border-ink px-3 py-1 text-sm hover:bg-ink/5">{n}</button>)}
      </div>
      <Box>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {FIELDS.map(([k, l]) => <TextInput key={k} label={l[locale]} value={vals[k]} onChange={(v) => setVals((x) => ({ ...x, [k]: v }))} />)}
        </div>
        <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" className="accent-[#FF5B1F]" checked={lower} onChange={(e) => setLower(e.currentTarget.checked)} />{tr ? "Küçük harfe çevir, boşlukları tire yap (raporlarda tekrar olmasın)" : "Lowercase and dash spaces (avoids duplicate rows in reports)"}</label>
      </Box>
      {err ? <ErrorNote>{err}</ErrorNote> : <Output label={tr ? "Kampanya linki" : "Campaign URL"} value={out} rows={3} />}
    </div>
  );
}
