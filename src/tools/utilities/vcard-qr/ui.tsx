"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { downloadFile } from "@/core/files";
import { Choice, TextField } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { QrBox } from "../_lib/QrBox";
import { mecard, vcard, type Contact } from "../_lib/vcard";

const EMPTY: Contact = { first: "", last: "", org: "", title: "", phone: "", mobile: "", email: "", url: "", street: "", city: "", zip: "", country: "", note: "" };

export default function VcardQr() {
  const tr = useI18n().locale === "tr";
  const [c, setC] = useState<Contact>(EMPTY);
  const [fmt, setFmt] = useState<"vcard" | "mecard">("vcard");
  const set = (k: keyof Contact) => (v: string) => setC((o) => ({ ...o, [k]: v }));
  const has = c.first || c.last || c.org;
  const payload = has ? (fmt === "vcard" ? vcard(c) : mecard(c)) : "";
  const F = (k: keyof Contact, tr_: string, en: string, ph?: string) => <TextField label={tr ? tr_ : en} value={c[k]} onChange={set(k)} placeholder={ph} />;

  return (
    <QrBox payload={payload} file="kartvizit-qr" empty={tr ? "Ad ya da şirket adı gir" : "Enter a name or company"}>
      <div className="grid gap-3 sm:grid-cols-2">
        {F("first", "Ad", "First name")}{F("last", "Soyad", "Last name")}
        {F("org", "Şirket", "Company")}{F("title", "Unvan", "Job title")}
        {F("mobile", "Cep telefonu", "Mobile", "+90 5xx xxx xx xx")}{F("phone", "İş telefonu", "Work phone")}
        {F("email", "E-posta", "Email")}{F("url", "Web sitesi", "Website", "https://")}
        {F("street", "Adres", "Street")}{F("city", "Şehir", "City")}
        {F("zip", "Posta kodu", "Postcode")}{F("country", "Ülke", "Country")}
        <div className="sm:col-span-2">{F("note", "Not", "Note")}</div>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <Choice label={tr ? "Biçim" : "Format"} value={fmt} onChange={setFmt} options={[{ value: "vcard", label: "vCard 3.0" }, { value: "mecard", label: tr ? "MECARD (daha sade kod)" : "MECARD (simpler code)" }]} />
        <Button disabled={!has} onClick={() => downloadFile(new Blob([vcard(c)], { type: "text/vcard" }), `${[c.first, c.last].filter(Boolean).join("-") || "kartvizit"}.vcf`)}>.vcf {tr ? "indir" : "download"}</Button>
      </div>
    </QrBox>
  );
}
