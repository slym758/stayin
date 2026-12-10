"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Choice } from "@/components/tool/controls";
import { Output, Stats, TextArea } from "@/components/tool/Panels";
import { findPII, redact, type Kind, type Style } from "../_lib/redact";

const KINDS: [Kind, string, string][] = [["email", "E-posta", "Email"], ["phone", "Telefon", "Phone"], ["tckn", "T.C. kimlik no", "Turkish ID"], ["iban", "IBAN", "IBAN"], ["card", "Kart no", "Card number"], ["ip", "IP adresi", "IP address"], ["url", "Bağlantı", "Link"], ["date", "Tarih", "Date"]];
const SAMPLE = { tr: "Merhaba, ben Ayşe Yılmaz. E-postam ayse.yilmaz@ornek.com, telefonum 0532 111 22 33.\nT.C. kimlik no: 10000000146. Ödemeyi TR33 0006 1005 1978 6457 8413 26 IBAN'ına yapabilirsiniz.\nKart: 4111 1111 1111 1111 · Doğum tarihi 14.05.1990 · IP 192.168.1.24", en: "Hi, I'm Alice Smith. Email alice.smith@example.com, phone +44 7700 900 123.\nPlease pay to IBAN GB82 WEST 1234 5698 7654 32.\nCard: 4111 1111 1111 1111 · Born 1990-05-14 · IP 192.168.1.24" };

export default function TextRedactor() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [text, setText] = useState(SAMPLE[locale]);
  const [kinds, setKinds] = useState<Kind[]>(["email", "phone", "tckn", "iban", "card", "ip"]);
  const [style, setStyle] = useState<Style>("label");
  const [custom, setCustom] = useState("");
  const { hits, out } = useMemo(() => {
    let src = text;
    // custom words first: replaced with a fixed label so they never appear in the output
    for (const w of custom.split(",").map((s) => s.trim()).filter(Boolean)) src = src.split(w).join(style === "label" ? (tr ? "[GİZLİ]" : "[REDACTED]") : "█".repeat(Math.min(w.length, 12)));
    const h = findPII(src, kinds);
    return { hits: h, out: redact(src, h, style, locale) };
  }, [text, kinds, style, custom, locale, tr]);
  const toggle = (k: Kind) => setKinds((x) => (x.includes(k) ? x.filter((y) => y !== k) : [...x, k]));

  return (
    <div className="space-y-4">
      <fieldset className="flex flex-wrap gap-1.5">
        <legend className="mb-1 text-sm font-medium">{tr ? "Gizlenecekler" : "What to hide"}</legend>
        {KINDS.map(([k, t, e]) => <button key={k} type="button" aria-pressed={kinds.includes(k)} onClick={() => toggle(k)} className={`rounded-full border-[1.5px] border-ink px-3 py-1 text-sm ${kinds.includes(k) ? "bg-ink text-paper" : ""}`}>{tr ? t : e}</button>)}
      </fieldset>
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <Choice label={tr ? "Gizleme biçimi" : "Style"} value={style} onChange={setStyle} options={[{ value: "label", label: tr ? "[ETİKET]" : "[LABEL]" }, { value: "block", label: "█████" }, { value: "partial", label: tr ? "Kısmi (son 4)" : "Partial (last 4)" }]} />
        <label className="min-w-60 flex-1 text-sm font-medium">{tr ? "Ayrıca gizle (virgülle: isim, şirket…)" : "Also hide (comma-separated: names, companies…)"}<input value={custom} onChange={(e) => setCustom(e.currentTarget.value)} placeholder={tr ? "Ayşe Yılmaz, Anadolu A.Ş." : "Alice Smith, Acme Ltd"} className="mt-1 h-10 w-full rounded-[10px] border-[1.5px] border-ink bg-paper px-3" /></label>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <TextArea label={tr ? "Metin" : "Text"} value={text} onChange={setText} rows={10} mono={false} />
        <Output label={tr ? "Gizlenmiş metin" : "Redacted text"} value={out} rows={10} />
      </div>
      <Stats items={KINDS.filter(([k]) => hits.some((h) => h.kind === k)).map(([k, t, e]) => [tr ? t : e, String(hits.filter((h) => h.kind === k).length)])} />
      <p className="text-graphite text-sm">{tr ? "T.C. kimlik numaraları, kart numaraları (Luhn) ve IBAN'lar (mod-97) kontrol hanesiyle doğrulanır; rastgele 11 haneli sayılar yanlışlıkla gizlenmez. Metin cihazından çıkmaz. Otomatik tespit her şeyi yakalayamaz; paylaşmadan önce sonucu gözden geçir." : "Turkish ID, card (Luhn) and IBAN (mod-97) numbers are checked by their check digits, so random numbers aren't masked by mistake. Text never leaves your device. Automatic detection can miss things; review before sharing."}</p>
    </div>
  );
}
