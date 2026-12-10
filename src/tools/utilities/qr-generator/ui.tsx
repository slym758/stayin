"use client";

import { useId, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Choice, TextField } from "@/components/tool/controls";
import { QrBox } from "../_lib/QrBox";
import { WifiFields, useWifi } from "../_lib/WifiFields";

type Kind = "text" | "wifi" | "email" | "sms" | "tel" | "geo";
const copy = {
  tr: { kind: "İçerik", text: "Metin / bağlantı", wifi: "Wi-Fi", email: "E-posta", sms: "SMS", tel: "Telefon", geo: "Konum", content: "İçerik", to: "Alıcı", subject: "Konu", body: "Mesaj", phone: "Telefon numarası", lat: "Enlem", lng: "Boylam", empty: "QR kod için bir şey yaz" },
  en: { kind: "Content", text: "Text / link", wifi: "Wi-Fi", email: "Email", sms: "SMS", tel: "Phone", geo: "Location", content: "Content", to: "To", subject: "Subject", body: "Message", phone: "Phone number", lat: "Latitude", lng: "Longitude", empty: "Type something for the QR code" },
};

export default function QrGenerator() {
  const c = copy[useI18n().locale];
  const areaId = useId();
  const [kind, setKind] = useState<Kind>("text");
  const [text, setText] = useState("https://stayin.tools");
  const [to, setTo] = useState(""), [subject, setSubject] = useState(""), [body, setBody] = useState("");
  const [phone, setPhone] = useState(""), [lat, setLat] = useState("41.0082"), [lng, setLng] = useState("28.9784");
  const wifi = useWifi();

  const payload =
    kind === "text" ? text
    : kind === "wifi" ? wifi.payload
    : kind === "email" ? (to ? `mailto:${to.trim()}${subject || body ? `?${[subject && `subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`].filter(Boolean).join("&")}` : ""}` : "")
    : kind === "sms" ? (phone ? `SMSTO:${phone.replace(/\s/g, "")}:${body}` : "")
    : kind === "tel" ? (phone ? `tel:${phone.replace(/\s/g, "")}` : "")
    : lat && lng && Number.isFinite(Number(lat)) && Number.isFinite(Number(lng)) ? `geo:${Number(lat)},${Number(lng)}` : "";

  return (
    <QrBox payload={payload} empty={c.empty}>
      <Choice label={c.kind} value={kind} onChange={setKind} options={(["text", "wifi", "email", "sms", "tel", "geo"] as Kind[]).map((k) => ({ value: k, label: c[k] }))} />
      {kind === "text" && (
        <div>
          <label htmlFor={areaId} className="mb-1 block text-sm font-medium">{c.content}</label>
          <textarea id={areaId} value={text} onChange={(e) => setText(e.currentTarget.value)} className="bg-paper border-ink h-28 w-full resize-y rounded-[12px] border-[1.5px] p-3 text-sm" />
        </div>
      )}
      {kind === "wifi" && <WifiFields {...wifi} />}
      {kind === "email" && (
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label={c.to} value={to} onChange={setTo} placeholder="ad@ornek.com" />
          <TextField label={c.subject} value={subject} onChange={setSubject} />
          <div className="sm:col-span-2"><TextField label={c.body} value={body} onChange={setBody} /></div>
        </div>
      )}
      {(kind === "sms" || kind === "tel") && (
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label={c.phone} value={phone} onChange={setPhone} placeholder="+90 5xx xxx xx xx" />
          {kind === "sms" && <TextField label={c.body} value={body} onChange={setBody} />}
        </div>
      )}
      {kind === "geo" && (
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label={c.lat} value={lat} onChange={setLat} mono />
          <TextField label={c.lng} value={lng} onChange={setLng} mono />
        </div>
      )}
    </QrBox>
  );
}
