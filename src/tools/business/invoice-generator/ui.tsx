"use client";

import { useMemo } from "react";
import { Plus, Printer, Trash2 } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { usePref, writePref } from "@/core/prefs";
import { Choice } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { toNum, totals, type Invoice, type Line } from "./invoice";

const KEY = "stayin:invoice-draft";

const copy = {
  tr: {
    invoice: "FATURA",
    number: "Fatura no",
    date: "Tarih",
    due: "Son ödeme",
    currency: "Para birimi",
    seller: "Düzenleyen",
    buyer: "Alıcı",
    sellerPh: "Firma / ad soyad\nAdres\nVergi dairesi · VKN",
    buyerPh: "Firma / ad soyad\nAdres\nVergi dairesi · VKN",
    item: "Açıklama",
    qty: "Miktar",
    price: "Birim fiyat",
    vat: "KDV %",
    amount: "Tutar",
    add: "Kalem ekle",
    remove: "Kalemi sil",
    subtotal: "Ara toplam",
    vatOf: "KDV (%{r})",
    total: "Genel toplam",
    notes: "Notlar",
    notesPh: "IBAN, ödeme koşulları…",
    print: "PDF kaydet / yazdır",
    reset: "Yeni fatura",
    saved: "Taslak bu cihazda otomatik saklanır.",
    newItem: "Hizmet bedeli",
  },
  en: {
    invoice: "INVOICE",
    number: "Invoice no",
    date: "Date",
    due: "Due",
    currency: "Currency",
    seller: "From",
    buyer: "Bill to",
    sellerPh: "Company / name\nAddress\nTax ID",
    buyerPh: "Company / name\nAddress\nTax ID",
    item: "Description",
    qty: "Qty",
    price: "Unit price",
    vat: "VAT %",
    amount: "Amount",
    add: "Add item",
    remove: "Remove item",
    subtotal: "Subtotal",
    vatOf: "VAT ({r}%)",
    total: "Total",
    notes: "Notes",
    notesPh: "Bank details, payment terms…",
    print: "Save PDF / print",
    reset: "New invoice",
    saved: "The draft is saved on this device automatically.",
    newItem: "Services",
  },
};

const today = () => new Date().toISOString().slice(0, 10);

function blank(locale: "tr" | "en"): Invoice {
  return {
    number: `${new Date().getFullYear()}-001`,
    date: today(),
    due: "",
    currency: locale === "tr" ? "TRY" : "EUR",
    seller: "",
    buyer: "",
    lines: [
      { description: copy[locale].newItem, quantity: 1, price: 1000, vat: 20 },
    ],
    notes: "",
  };
}

export default function InvoiceGenerator() {
  const { locale } = useI18n();
  const c = copy[locale];
  const raw = usePref(KEY, "");
  const inv = useMemo<Invoice>(() => {
    try {
      return raw ? (JSON.parse(raw) as Invoice) : blank(locale);
    } catch {
      return blank(locale);
    }
  }, [raw, locale]);
  const save = (next: Invoice) => writePref(KEY, JSON.stringify(next));
  const set =
    <K extends keyof Invoice>(k: K) =>
    (v: Invoice[K]) =>
      save({ ...inv, [k]: v });
  const setLine = (i: number, patch: Partial<Line>) =>
    save({
      ...inv,
      lines: inv.lines.map((l, n) => (n === i ? { ...l, ...patch } : l)),
    });
  const t = totals(inv.lines);
  const money = (n: number) => {
    try {
      return n.toLocaleString(locale, {
        style: "currency",
        currency: inv.currency,
      });
    } catch {
      return `${n.toFixed(2)} ${inv.currency}`;
    }
  };
  const fmtDate = (d: string) =>
    d
      ? new Date(`${d}T12:00`).toLocaleDateString(locale, { dateStyle: "long" })
      : "";
  const cell =
    "bg-transparent w-full rounded-md px-1.5 py-1 hover:bg-hover focus:bg-paper focus:outline-2 focus:outline-orange print:p-0";

  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap items-end gap-x-6 gap-y-3">
        <Choice
          label={c.currency}
          value={inv.currency}
          onChange={set("currency")}
          options={["TRY", "USD", "EUR", "GBP"].map((v) => ({
            value: v,
            label: v,
          }))}
        />
        <Button variant="primary" onClick={() => window.print()}>
          <Printer size={16} aria-hidden="true" />
          {c.print}
        </Button>
        <Button onClick={() => save(blank(locale))}>{c.reset}</Button>
        <p className="text-graphite text-sm">{c.saved}</p>
      </div>

      <article className="print-area bg-paper border-ink mx-auto max-w-4xl space-y-8 rounded-[14px] border-[1.5px] p-4 text-sm sm:p-10">
        <header className="flex flex-wrap items-start justify-between gap-6">
          <h2 className="font-display text-3xl font-bold tracking-tight">
            {c.invoice}
          </h2>
          <dl className="grid grid-cols-[auto_auto] gap-x-4 gap-y-1">
            <dt className="text-graphite self-center">{c.number}</dt>
            <dd>
              <input
                aria-label={c.number}
                className={`${cell} font-mono`}
                value={inv.number}
                onChange={(e) => set("number")(e.currentTarget.value)}
              />
            </dd>
            <dt className="text-graphite self-center">{c.date}</dt>
            <dd>
              <input
                aria-label={c.date}
                type="date"
                className={`${cell} print:hidden`}
                value={inv.date}
                onChange={(e) => set("date")(e.currentTarget.value)}
              />
              <span className="hidden print:inline">{fmtDate(inv.date)}</span>
            </dd>
            <dt className="text-graphite self-center">{c.due}</dt>
            <dd>
              <input
                aria-label={c.due}
                type="date"
                className={`${cell} print:hidden`}
                value={inv.due}
                onChange={(e) => set("due")(e.currentTarget.value)}
              />
              <span className="hidden print:inline">{fmtDate(inv.due)}</span>
            </dd>
          </dl>
        </header>

        <div className="grid gap-6 sm:grid-cols-2">
          {(["seller", "buyer"] as const).map((k) => (
            <label key={k} className="block">
              <span className="text-graphite mb-1 block text-xs font-semibold tracking-wide uppercase">
                {c[k]}
              </span>
              <textarea
                rows={4}
                className={`${cell} resize-none leading-relaxed`}
                placeholder={c[k === "seller" ? "sellerPh" : "buyerPh"]}
                value={inv[k]}
                onChange={(e) => set(k)(e.currentTarget.value)}
              />
            </label>
          ))}
        </div>

        {/* On phones the table scrolls sideways instead of squeezing the columns. */}
        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0 print:overflow-visible">
          <table className="w-full min-w-[640px] border-collapse print:min-w-0">
            <thead>
              <tr className="border-ink text-graphite border-b-[1.5px] text-left text-xs uppercase">
                <th className="py-2 font-semibold">{c.item}</th>
                <th className="w-20 py-2 text-right font-semibold">{c.qty}</th>
                <th className="w-32 py-2 text-right font-semibold">
                  {c.price}
                </th>
                <th className="w-20 py-2 text-right font-semibold">{c.vat}</th>
                <th className="w-36 py-2 text-right font-semibold">
                  {c.amount}
                </th>
                <th className="no-print w-8" />
              </tr>
            </thead>
            <tbody>
              {inv.lines.map((l, i) => (
                <tr key={i} className="border-line border-b align-top">
                  <td className="py-1">
                    <input
                      aria-label={c.item}
                      className={cell}
                      value={l.description}
                      onChange={(e) =>
                        setLine(i, { description: e.currentTarget.value })
                      }
                    />
                  </td>
                  <td className="py-1">
                    <input
                      aria-label={c.qty}
                      inputMode="decimal"
                      className={`${cell} text-right font-mono`}
                      value={l.quantity}
                      onChange={(e) =>
                        setLine(i, { quantity: e.currentTarget.value })
                      }
                    />
                  </td>
                  <td className="py-1">
                    <input
                      aria-label={c.price}
                      inputMode="decimal"
                      className={`${cell} text-right font-mono`}
                      value={l.price}
                      onChange={(e) =>
                        setLine(i, { price: e.currentTarget.value })
                      }
                    />
                  </td>
                  <td className="py-1">
                    <input
                      aria-label={c.vat}
                      inputMode="decimal"
                      className={`${cell} text-right font-mono`}
                      value={l.vat}
                      onChange={(e) =>
                        setLine(i, { vat: e.currentTarget.value })
                      }
                    />
                  </td>
                  <td className="py-2 text-right font-mono">
                    {money(toNum(l.quantity) * toNum(l.price))}
                  </td>
                  <td className="no-print py-1 text-right">
                    <button
                      type="button"
                      aria-label={c.remove}
                      disabled={inv.lines.length === 1}
                      className="hover:bg-hover grid size-8 place-items-center rounded-md disabled:opacity-30"
                      onClick={() =>
                        save({
                          ...inv,
                          lines: inv.lines.filter((_, n) => n !== i),
                        })
                      }
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Button
          className="no-print"
          onClick={() =>
            save({
              ...inv,
              lines: [
                ...inv.lines,
                {
                  description: "",
                  quantity: 1,
                  price: 0,
                  vat: inv.lines.at(-1)?.vat ?? 20,
                },
              ],
            })
          }
        >
          <Plus size={16} aria-hidden="true" />
          {c.add}
        </Button>

        <div className="flex flex-wrap justify-between gap-6">
          <label className="block min-w-60 flex-1">
            <span className="text-graphite mb-1 block text-xs font-semibold tracking-wide uppercase">
              {c.notes}
            </span>
            <textarea
              rows={3}
              className={`${cell} resize-none`}
              placeholder={c.notesPh}
              value={inv.notes}
              onChange={(e) => set("notes")(e.currentTarget.value)}
            />
          </label>
          <dl className="w-72 space-y-1">
            <div className="flex justify-between">
              <dt>{c.subtotal}</dt>
              <dd className="font-mono">{money(t.subtotal)}</dd>
            </div>
            {t.vat.map((v) => (
              <div key={v.rate} className="flex justify-between">
                <dt>{c.vatOf.replace("{r}", String(v.rate))}</dt>
                <dd className="font-mono">{money(v.tax)}</dd>
              </div>
            ))}
            <div className="border-ink flex justify-between border-t-[1.5px] pt-2 text-lg font-semibold">
              <dt>{c.total}</dt>
              <dd className="font-mono">{money(t.total)}</dd>
            </div>
          </dl>
        </div>
      </article>
    </div>
  );
}
