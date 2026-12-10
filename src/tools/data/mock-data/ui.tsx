"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, Output } from "@/components/tool/Panels";
import { Choice, NumberField } from "@/components/tool/controls";
import { writeCsv, rowsToSql } from "@/ops/data";
import { KINDS, makeRow, seed, type Kind } from "./fake";

const LABELS: Record<Kind, [string, string]> = {
  id: ["Sıra no", "Row number"], uuid: ["UUID", "UUID"], firstName: ["Ad", "First name"], lastName: ["Soyad", "Last name"], fullName: ["Ad soyad", "Full name"],
  email: ["E-posta", "Email"], phone: ["Telefon", "Phone"], username: ["Kullanıcı adı", "Username"], company: ["Şirket", "Company"], jobTitle: ["Unvan", "Job title"],
  city: ["Şehir", "City"], country: ["Ülke", "Country"], street: ["Adres", "Street address"], postcode: ["Posta kodu", "Postcode"], date: ["Tarih", "Date"],
  datetime: ["Tarih-saat", "Date-time"], int: ["Tam sayı", "Integer"], price: ["Fiyat", "Price"], bool: ["Doğru/yanlış", "Boolean"], color: ["Renk (hex)", "Colour (hex)"],
  ipv4: ["IPv4", "IPv4"], url: ["URL", "URL"], word: ["Kelime", "Word"], sentence: ["Cümle", "Sentence"], status: ["Durum", "Status"],
};
type Fmt = "json" | "csv" | "sql" | "ndjson";

export default function MockData() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [fields, setFields] = useState<{ name: string; kind: Kind }[]>([
    { name: "id", kind: "id" }, { name: tr ? "ad_soyad" : "name", kind: "fullName" }, { name: "email", kind: "email" },
    { name: tr ? "sehir" : "city", kind: "city" }, { name: tr ? "kayit_tarihi" : "signed_up", kind: "date" }, { name: tr ? "aktif" : "active", kind: "bool" },
  ]);
  const [count, setCount] = useState(20);
  const [lang, setLang] = useState<"tr" | "en">(locale);
  const [fmt, setFmt] = useState<Fmt>("json");
  const [s, setS] = useState(42);

  const out = useMemo(() => {
    seed(s);
    const rows = Array.from({ length: count }, (_, i) => makeRow(fields, i, lang));
    if (fmt === "json") return JSON.stringify(rows, null, 2);
    if (fmt === "ndjson") return rows.map((r) => JSON.stringify(r)).join("\n");
    const head = fields.map((f) => f.name);
    const body = rows.map((r) => head.map((h) => (r[h] === undefined ? "" : String(r[h]))));
    if (fmt === "csv") return writeCsv([head, ...body], ",");
    return rowsToSql(head, rows.map((r) => head.map((h) => r[h])), { table: tr ? "kayitlar" : "records", dialect: "postgres", create: true, batch: 100 });
  }, [fields, count, lang, fmt, s, tr]);

  const set = (i: number, p: Partial<{ name: string; kind: Kind }>) => setFields((fs) => fs.map((f, j) => (j === i ? { ...f, ...p } : f)));
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="space-y-4">
        <Box title={tr ? "Alanlar" : "Fields"}>
          <ul className="space-y-2">
            {fields.map((f, i) => (
              <li key={i} className="flex gap-2">
                <input aria-label={tr ? "Alan adı" : "Field name"} value={f.name} onChange={(e) => set(i, { name: e.currentTarget.value })} className="min-w-0 flex-1 rounded-[10px] border-[1.5px] border-ink bg-paper px-2 py-1.5 font-mono text-sm" />
                <select aria-label={tr ? "Veri türü" : "Data type"} value={f.kind} onChange={(e) => set(i, { kind: e.currentTarget.value as Kind })} className="rounded-[10px] border-[1.5px] border-ink bg-paper px-2 py-1.5 text-sm">
                  {KINDS.map((k) => <option key={k} value={k}>{LABELS[k][tr ? 0 : 1]}</option>)}
                </select>
                <button type="button" aria-label={tr ? "Alanı sil" : "Remove field"} onClick={() => setFields((fs) => fs.filter((_, j) => j !== i))} className="rounded-[10px] border-[1.5px] border-ink px-2.5">×</button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setFields((fs) => [...fs, { name: `alan_${fs.length + 1}`, kind: "word" }])} className="mt-3 rounded-full border-[1.5px] border-ink px-3 py-1 text-sm">+ {tr ? "Alan ekle" : "Add field"}</button>
        </Box>
        <div className="grid grid-cols-2 gap-3">
          <NumberField label={tr ? "Satır sayısı" : "Rows"} value={count} min={1} max={10000} onChange={setCount} />
          <NumberField label={tr ? "Tohum (aynı tohum = aynı veri)" : "Seed (same seed = same data)"} value={s} min={1} max={999999} onChange={setS} />
        </div>
        <Choice label={tr ? "Veri dili" : "Data locale"} value={lang} onChange={setLang} options={[{ value: "tr", label: "Türkçe" }, { value: "en", label: "English" }]} />
        <Choice<Fmt> label={tr ? "Biçim" : "Format"} value={fmt} onChange={setFmt} options={[{ value: "json", label: "JSON" }, { value: "ndjson", label: "NDJSON" }, { value: "csv", label: "CSV" }, { value: "sql", label: "SQL" }]} />
        <button type="button" onClick={() => setS(Math.floor(Math.random() * 999999) + 1)} className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper">{tr ? "Yeni veri üret" : "Generate new data"}</button>
      </div>
      <Output label={tr ? "Sahte veri" : "Mock data"} value={out} rows={24} />
    </div>
  );
}
