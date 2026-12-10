"use client";

import { useMemo } from "react";
import { ImagePlus, Plus, Printer, Trash2 } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { usePref, writePref } from "@/core/prefs";
import { Choice } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { amountInWords, CURRENCIES } from "@/calc/words";
import { toNum, totals, type Line } from "../invoice-generator/invoice";
import { DOCS, type Col, type L } from "./docs";

/** Shared across all documents so the sender details and logo are typed once. */
const SELLER_KEY = "stayin:doc-seller";
const LOGO_KEY = "stayin:doc-logo";

interface Doc { number: string; date: string; due: string; currency: string; seller: string; buyer: string; extra: string[]; lines: Line[]; notes: string }

const UI = {
  tr: { currency: "Para birimi", print: "PDF kaydet / yazdır", reset: "Sıfırla", saved: "Taslak ve firma bilgilerin bu cihazda otomatik saklanır.", add: "Satır ekle", remove: "Satırı sil", subtotal: "Ara toplam", vatOf: "KDV (%{r})", date: "Tarih", logo: "Logo ekle", logoRemove: "Logoyu kaldır", partyPh: "Firma / ad soyad\nAdres\nVergi dairesi · VKN / TCKN", notes: "Notlar", words: "Yalnız", signature: "İmza", sign: "Ad soyad · imza" },
  en: { currency: "Currency", print: "Save PDF / print", reset: "Reset", saved: "Your draft and company details are saved on this device automatically.", add: "Add row", remove: "Remove row", subtotal: "Subtotal", vatOf: "VAT ({r}%)", date: "Date", logo: "Add logo", logoRemove: "Remove logo", partyPh: "Company / name\nAddress\nTax ID", notes: "Notes", words: "Amount in words", signature: "Signature", sign: "Name · signature" },
};
const COL: Record<Col, L> = { date: { tr: "Tarih", en: "Date" }, code: { tr: "Kod", en: "Code" }, description: { tr: "Açıklama", en: "Description" }, quantity: { tr: "Miktar", en: "Qty" }, price: { tr: "Birim fiyat", en: "Unit price" }, vat: { tr: "KDV %", en: "VAT %" }, amount: { tr: "Tutar", en: "Amount" } };
const WIDTH: Record<Col, string> = { date: "w-32", code: "w-28", description: "", quantity: "w-20", price: "w-32", vat: "w-16", amount: "w-36" };

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const plusDays = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };

async function shrinkLogo(file: File): Promise<string> {
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, 480 / bmp.width, 240 / bmp.height);
  const cv = document.createElement("canvas");
  cv.width = Math.round(bmp.width * s); cv.height = Math.round(bmp.height * s);
  cv.getContext("2d")!.drawImage(bmp, 0, 0, cv.width, cv.height);
  return cv.toDataURL("image/png");
}

export function DocEditor({ kind }: { kind: keyof typeof DOCS }) {
  const { locale } = useI18n();
  const c = UI[locale];
  const k = DOCS[kind];
  const raw = usePref(k.key, "");
  const sellerShared = usePref(SELLER_KEY, "");
  const logo = usePref(LOGO_KEY, "");
  const priced = k.cols.includes("price");
  const hasVat = k.cols.includes("vat");

  const blank = (): Doc => ({
    number: `${new Date().getFullYear()}-001`, date: iso(new Date()), due: k.date2 ? plusDays(k.date2Days ?? 0) : "", currency: locale === "tr" ? "TRY" : "EUR",
    seller: sellerShared, buyer: "", extra: (k.extra ?? []).map(() => ""), notes: k.notes?.[locale] ?? "",
    lines: k.lines.map((x) => ({ description: x.description[locale], quantity: x.quantity, price: x.price, vat: k.vat, date: k.cols.includes("date") ? iso(new Date()) : undefined, code: typeof x.code === "string" ? x.code : x.code?.[locale] })),
  });
  const doc = useMemo<Doc>(() => {
    try {
      if (!raw) return blank();
      const d = JSON.parse(raw) as Doc;
      return { ...blank(), ...d, extra: d.extra ?? (k.extra ?? []).map(() => "") };
    } catch { return blank(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raw, locale]);

  const save = (next: Doc) => writePref(k.key, JSON.stringify(next));
  const set = <K extends keyof Doc>(key: K) => (v: Doc[K]) => { if (key === "seller") writePref(SELLER_KEY, v as string); save({ ...doc, [key]: v }); };
  const setLine = (i: number, patch: Partial<Line>) => save({ ...doc, lines: doc.lines.map((l, n) => (n === i ? { ...l, ...patch } : l)) });

  const lines = hasVat ? doc.lines : doc.lines.map((l) => ({ ...l, vat: 0 }));
  const t = totals(lines);
  const qtyTotal = doc.lines.reduce((s, l) => s + toNum(l.quantity), 0);
  const money = (n: number) => { try { return n.toLocaleString(locale, { style: "currency", currency: doc.currency }); } catch { return `${n.toFixed(2)} ${doc.currency}`; } };
  const fmtDate = (d?: string) => (d ? new Date(`${d}T12:00`).toLocaleDateString(locale, { dateStyle: "long" }) : "");
  let words = "";
  if (k.words && priced && t.total > 0) { try { words = amountInWords(t.total.toFixed(2), doc.currency as keyof typeof CURRENCIES, locale, locale === "tr"); } catch { words = ""; } }
  const cell = "bg-transparent w-full rounded-md px-1.5 py-1 hover:bg-hover focus:bg-paper focus:outline-2 focus:outline-orange print:p-0";
  const label = (col: Col) => (k.colLabels?.[col] ?? COL[col])[locale];
  const lineAmount = (l: Line) => toNum(l.quantity) * toNum(l.price) * (kind === "expense-report" ? 1 + toNum(l.vat) / 100 : 1);
  const right = (col: Col) => col === "quantity" || col === "price" || col === "vat" || col === "amount";

  const input = (l: Line, i: number, col: Exclude<Col, "amount">) => {
    const key = col === "description" ? "description" : col;
    if (col === "date") return <><input aria-label={label(col)} type="date" className={`${cell} print:hidden`} value={l.date ?? ""} onChange={(e) => setLine(i, { date: e.currentTarget.value })} /><span className="hidden print:inline">{l.date ? new Date(`${l.date}T12:00`).toLocaleDateString(locale) : ""}</span></>;
    return <input aria-label={label(col)} inputMode={right(col) ? "decimal" : undefined} className={`${cell} ${right(col) ? "text-right font-mono" : ""} ${col === "code" ? "font-mono text-xs" : ""}`} value={String(l[key as keyof Line] ?? "")} onChange={(e) => setLine(i, { [key]: e.currentTarget.value })} />;
  };

  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap items-end gap-x-6 gap-y-3">
        {priced && <Choice label={c.currency} value={doc.currency} onChange={set("currency")} options={["TRY", "USD", "EUR", "GBP"].map((v) => ({ value: v, label: v }))} />}
        <Button variant="primary" onClick={() => window.print()}><Printer size={16} aria-hidden="true" />{c.print}</Button>
        <Button onClick={() => save(blank())}>{c.reset}</Button>
        <p className="text-graphite text-sm">{c.saved}</p>
      </div>

      <article className="print-area bg-paper border-ink mx-auto max-w-4xl space-y-8 rounded-[14px] border-[1.5px] p-4 text-sm sm:p-10">
        <header className="flex flex-wrap items-start justify-between gap-6">
          <div className="space-y-3">
            {logo ? (
              <button type="button" title={c.logoRemove} aria-label={c.logoRemove} onClick={() => writePref(LOGO_KEY, "")} className="block">
                {/* eslint-disable-next-line @next/next/no-img-element -- local data URL */}
                <img src={logo} alt="" className="max-h-16 max-w-56 object-contain" />
              </button>
            ) : (
              <label className="no-print text-graphite inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-dashed border-ink/40 px-2.5 py-1.5 text-xs hover:bg-hover">
                <ImagePlus size={14} aria-hidden="true" />{c.logo}
                <input type="file" accept="image/*" className="sr-only" onChange={async (e) => { const f = e.currentTarget.files?.[0]; if (f) writePref(LOGO_KEY, await shrinkLogo(f)); }} />
              </label>
            )}
            <h2 className="font-display text-3xl font-bold tracking-tight">{k.title[locale]}</h2>
          </div>
          <dl className="grid grid-cols-[auto_auto] gap-x-4 gap-y-1">
            <dt className="text-graphite self-center">{k.numberLabel[locale]}</dt>
            <dd><input aria-label={k.numberLabel[locale]} className={`${cell} font-mono`} value={doc.number} onChange={(e) => set("number")(e.currentTarget.value)} /></dd>
            {([["date", c.date], ...(k.date2 ? [["due", k.date2[locale]]] : [])] as ["date" | "due", string][]).map(([key, lab]) => (
              <div key={key} className="contents">
                <dt className="text-graphite self-center">{lab}</dt>
                <dd><input aria-label={lab} type="date" className={`${cell} print:hidden`} value={doc[key]} onChange={(e) => set(key)(e.currentTarget.value)} /><span className="hidden print:inline">{fmtDate(doc[key])}</span></dd>
              </div>
            ))}
            {(k.extra ?? []).map((x, i) => (
              <div key={i} className="contents">
                <dt className="text-graphite self-center">{x[locale]}</dt>
                <dd><input aria-label={x[locale]} className={cell} value={doc.extra[i] ?? ""} onChange={(e) => set("extra")(doc.extra.map((v, n) => (n === i ? e.currentTarget.value : v)))} /></dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="grid gap-6 sm:grid-cols-2">
          {(["seller", "buyer"] as const).map((key, i) => (
            <label key={key} className="block">
              <span className="text-graphite mb-1 block text-xs font-semibold tracking-wide uppercase">{k.parties[i][locale]}</span>
              <textarea rows={4} className={`${cell} resize-none leading-relaxed`} placeholder={c.partyPh} value={doc[key]} onChange={(e) => set(key)(e.currentTarget.value)} />
            </label>
          ))}
        </div>

        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0 print:overflow-visible">
          <table className="w-full min-w-[640px] border-collapse print:min-w-0">
            <thead>
              <tr className="border-ink text-graphite border-b-[1.5px] text-left text-xs uppercase">
                {k.cols.map((col) => <th key={col} className={`${WIDTH[col]} py-2 font-semibold ${right(col) ? "text-right" : ""}`}>{label(col)}</th>)}
                <th className="no-print w-8" />
              </tr>
            </thead>
            <tbody>
              {doc.lines.map((l, i) => (
                <tr key={i} className="border-line border-b align-top">
                  {k.cols.map((col) => <td key={col} className={col === "amount" ? "py-2 text-right font-mono" : "py-1"}>{col === "amount" ? money(lineAmount(l)) : input(l, i, col)}</td>)}
                  <td className="no-print py-1 text-right">
                    <button type="button" aria-label={c.remove} disabled={doc.lines.length === 1} className="hover:bg-hover grid size-8 place-items-center rounded-md disabled:opacity-30" onClick={() => save({ ...doc, lines: doc.lines.filter((_, n) => n !== i) })}><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Button className="no-print" onClick={() => { const last = doc.lines.at(-1); save({ ...doc, lines: [...doc.lines, { description: "", quantity: 1, price: 0, vat: last?.vat ?? k.vat, date: last?.date, code: "" }] }); }}>
          <Plus size={16} aria-hidden="true" />{c.add}
        </Button>

        <div className="flex flex-wrap justify-between gap-6">
          <label className="block min-w-60 flex-1">
            <span className="text-graphite mb-1 block text-xs font-semibold tracking-wide uppercase">{c.notes}</span>
            <textarea rows={3} className={`${cell} resize-none`} placeholder={k.notesPh[locale]} value={doc.notes} onChange={(e) => set("notes")(e.currentTarget.value)} />
          </label>
          <dl className="w-72 space-y-1">
            {priced ? (
              <>
                {hasVat && t.vat.length > 0 && (
                  <>
                    <div className="flex justify-between"><dt>{c.subtotal}</dt><dd className="font-mono">{money(t.subtotal)}</dd></div>
                    {t.vat.map((v) => <div key={v.rate} className="flex justify-between"><dt>{c.vatOf.replace("{r}", String(v.rate))}</dt><dd className="font-mono">{money(v.tax)}</dd></div>)}
                  </>
                )}
                <div className="border-ink flex justify-between border-t-[1.5px] pt-2 text-lg font-semibold"><dt>{k.totalLabel[locale]}</dt><dd className="font-mono">{money(t.total)}</dd></div>
              </>
            ) : (
              <div className="border-ink flex justify-between border-t-[1.5px] pt-2 text-lg font-semibold"><dt>{k.totalLabel[locale]}</dt><dd className="font-mono">{qtyTotal.toLocaleString(locale)}</dd></div>
            )}
          </dl>
        </div>
        {words && <p className="border-line border-t pt-3 text-sm"><span className="text-graphite">{c.words}: </span><span className="font-medium">{locale === "tr" ? words.replace(/^Yalnız\s*/, "") : words}</span></p>}

        {k.signatures && (
          <div className="grid gap-8 pt-6 sm:grid-cols-2">
            {k.signatures.map((s, i) => (
              <div key={i} className={k.signatures!.length === 1 ? "sm:col-start-2" : ""}>
                <div className="border-ink h-14 border-b" />
                <p className="mt-1 text-xs font-semibold tracking-wide uppercase">{s[locale]}</p>
                <p className="text-graphite text-xs">{c.sign}</p>
              </div>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}
