"use client";

import { useEffect, useId, useState } from "react";
import QRCode from "qrcode";
import { useI18n } from "@/i18n/client";
import { downloadFile } from "@/core/files";
import { Choice, Slider, TextField, Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { wifiPayload } from "./wifi";

const copy = {
  tr: { kind: "İçerik", text: "Metin / bağlantı", wifi: "Wi-Fi", content: "İçerik", ssid: "Ağ adı", password: "Şifre", security: "Güvenlik", open: "Açık", hidden: "Gizli ağ", size: "Boyut", level: "Hata düzeltme", fg: "Renk", bg: "Arka plan", empty: "QR kod için bir şey yaz", tooLong: "Bu kadar uzun bir içerik QR koda sığmıyor" },
  en: { kind: "Content", text: "Text / link", wifi: "Wi-Fi", content: "Content", ssid: "Network name", password: "Password", security: "Security", open: "Open", hidden: "Hidden network", size: "Size", level: "Error correction", fg: "Color", bg: "Background", empty: "Type something for the QR code", tooLong: "That much content does not fit in a QR code" },
};

type Level = "L" | "M" | "Q" | "H";

export default function QrGenerator() {
  const c = copy[useI18n().locale];
  const areaId = useId();
  const [kind, setKind] = useState<"text" | "wifi">("text");
  const [text, setText] = useState("https://stayin.tools");
  const [ssid, setSsid] = useState("");
  const [password, setPassword] = useState("");
  const [security, setSecurity] = useState<"WPA" | "WEP" | "nopass">("WPA");
  const [hidden, setHidden] = useState(false);
  const [size, setSize] = useState(512);
  const [level, setLevel] = useState<Level>("M");
  const [fg, setFg] = useState("#1a1915");
  const [bg, setBg] = useState("#ffffff");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");

  const payload = kind === "text" ? text : ssid ? wifiPayload(ssid, password, security, hidden) : "";
  const opts = { errorCorrectionLevel: level, margin: 2, color: { dark: fg, light: bg } };

  useEffect(() => {
    let live = true;
    if (!payload) return;
    QRCode.toString(payload, { ...opts, type: "svg" })
      .then((s) => live && (setSvg(s), setError("")))
      .catch(() => live && setError(c.tooLong));
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payload, level, fg, bg, c.tooLong]);

  const png = async () => {
    const url = await QRCode.toDataURL(payload, { ...opts, width: size });
    downloadFile(await (await fetch(url)).blob(), "qr.png");
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-4">
        <Choice label={c.kind} value={kind} onChange={setKind} options={[{ value: "text", label: c.text }, { value: "wifi", label: c.wifi }]} />
        {kind === "text" ? (
          <div>
            <label htmlFor={areaId} className="mb-1 block text-sm font-medium">{c.content}</label>
            <textarea id={areaId} value={text} onChange={(e) => setText(e.currentTarget.value)} className="bg-paper border-ink h-28 w-full resize-y rounded-[12px] border-[1.5px] p-3 text-sm" />
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField label={c.ssid} value={ssid} onChange={setSsid} />
            {security !== "nopass" && <TextField label={c.password} value={password} onChange={setPassword} />}
            <Choice label={c.security} value={security} onChange={setSecurity} options={[{ value: "WPA", label: "WPA/WPA2/WPA3" }, { value: "WEP", label: "WEP" }, { value: "nopass", label: c.open }]} />
            <Toggle label={c.hidden} checked={hidden} onChange={setHidden} />
          </div>
        )}
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          <Choice label={c.level} value={level} onChange={setLevel} options={(["L", "M", "Q", "H"] as const).map((v) => ({ value: v, label: v }))} />
          <label className="text-sm font-medium">{c.fg}<input type="color" value={fg} onChange={(e) => setFg(e.currentTarget.value)} className="border-ink mt-1 block size-10 rounded-[10px] border-[1.5px]" /></label>
          <label className="text-sm font-medium">{c.bg}<input type="color" value={bg} onChange={(e) => setBg(e.currentTarget.value)} className="border-ink mt-1 block size-10 rounded-[10px] border-[1.5px]" /></label>
        </div>
        <Slider label={c.size} value={size} min={128} max={2048} step={64} display={(v) => `${v} px`} onChange={setSize} />
      </div>
      <div className="space-y-3">
        <div className="border-ink grid aspect-square place-items-center overflow-hidden rounded-[14px] border-[1.5px] bg-white">
          {!payload ? (
            <p className="text-graphite p-4 text-center text-sm">{c.empty}</p>
          ) : error ? (
            <p role="alert" className="text-danger p-4 text-center text-sm">{error}</p>
          ) : (
            // QR SVG is generated locally by the qrcode library from the user's own input.
            <div className="size-full [&>svg]:size-full" dangerouslySetInnerHTML={{ __html: svg }} />
          )}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="primary" disabled={!payload || !!error} onClick={() => void png()}>PNG</Button>
          <Button disabled={!payload || !!error} onClick={() => downloadFile(new Blob([svg], { type: "image/svg+xml" }), "qr.svg")}>SVG</Button>
        </div>
      </div>
    </div>
  );
}
