"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, ResultRows } from "@/components/tool/Panels";
import { CopyButton } from "@/components/ui/CopyButton";

type Row = [string, string];

function collect(tr: boolean): { title: string; rows: Row[] }[] {
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { effectiveType?: string; downlink?: number; rtt?: number; saveData?: boolean } };
  const mq = (q: string) => matchMedia(q).matches;
  const yes = (b: boolean) => (b ? (tr ? "evet" : "yes") : tr ? "hayır" : "no");
  const gl = (() => {
    try {
      const c = document.createElement("canvas").getContext("webgl");
      if (!c) return "—";
      const ext = c.getExtension("WEBGL_debug_renderer_info");
      return String(ext ? c.getParameter(ext.UNMASKED_RENDERER_WEBGL) : c.getParameter(c.RENDERER));
    } catch { return "—"; }
  })();
  return [
    { title: tr ? "Tarayıcı" : "Browser", rows: [
      ["User-Agent", n.userAgent],
      [tr ? "Diller" : "Languages", (n.languages ?? [n.language]).join(", ")],
      [tr ? "Çerezler açık" : "Cookies enabled", yes(n.cookieEnabled)],
      ["Do Not Track", n.doNotTrack ?? "—"],
      ["Global Privacy Control", yes(!!(n as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl)],
      [tr ? "Çevrimiçi" : "Online", yes(n.onLine)],
      ["PDF viewer", yes(!!n.pdfViewerEnabled)],
    ] },
    { title: tr ? "Ekran" : "Screen", rows: [
      [tr ? "Ekran çözünürlüğü" : "Screen resolution", `${screen.width} × ${screen.height}`],
      [tr ? "Kullanılabilir alan" : "Available area", `${screen.availWidth} × ${screen.availHeight}`],
      [tr ? "Pencere (viewport)" : "Viewport", `${innerWidth} × ${innerHeight}`],
      [tr ? "Piksel oranı" : "Device pixel ratio", String(devicePixelRatio)],
      [tr ? "Renk derinliği" : "Colour depth", `${screen.colorDepth} bit`],
      [tr ? "Yön" : "Orientation", screen.orientation?.type ?? "—"],
      [tr ? "Koyu tema tercihi" : "Prefers dark", yes(mq("(prefers-color-scheme: dark)"))],
      [tr ? "Az hareket tercihi" : "Prefers reduced motion", yes(mq("(prefers-reduced-motion: reduce)"))],
      [tr ? "Geniş renk (P3)" : "Wide gamut (P3)", yes(mq("(color-gamut: p3)"))],
      ["HDR", yes(mq("(dynamic-range: high)"))],
      [tr ? "Dokunmatik" : "Touch points", String(n.maxTouchPoints)],
      [tr ? "İşaretçi" : "Pointer", mq("(pointer: coarse)") ? (tr ? "parmak (kaba)" : "coarse (finger)") : tr ? "fare (hassas)" : "fine (mouse)"],
    ] },
    { title: tr ? "Cihaz" : "Device", rows: [
      [tr ? "Platform" : "Platform", n.platform || "—"],
      [tr ? "İşlemci çekirdeği" : "CPU cores", String(n.hardwareConcurrency ?? "—")],
      [tr ? "Bellek (yaklaşık)" : "Memory (approx.)", n.deviceMemory ? `${n.deviceMemory} GB+` : "—"],
      ["GPU", gl],
      ["WebGPU", yes("gpu" in n)],
      [tr ? "Bağlantı" : "Connection", n.connection ? `${n.connection.effectiveType ?? "?"} · ${n.connection.downlink ?? "?"} Mb/s · ${n.connection.rtt ?? "?"} ms` : "—"],
    ] },
    { title: tr ? "Zaman ve bölge" : "Time & locale", rows: [
      [tr ? "Saat dilimi" : "Time zone", Intl.DateTimeFormat().resolvedOptions().timeZone],
      [tr ? "UTC farkı" : "UTC offset", (() => { const o = -new Date().getTimezoneOffset(); return `UTC${o >= 0 ? "+" : "-"}${String(Math.floor(Math.abs(o) / 60)).padStart(2, "0")}:${String(Math.abs(o) % 60).padStart(2, "0")}`; })()],
      [tr ? "Bölge ayarı" : "Locale", Intl.DateTimeFormat().resolvedOptions().locale],
      [tr ? "Sayı biçimi" : "Number format", (1234567.89).toLocaleString()],
    ] },
  ];
}

export default function BrowserInfo() {
  const tr = useI18n().locale === "tr";
  const [data, setData] = useState<{ title: string; rows: Row[] }[] | null>(null);
  useEffect(() => {
    const update = () => setData(collect(tr));
    const id = requestAnimationFrame(update);
    addEventListener("resize", update);
    return () => { cancelAnimationFrame(id); removeEventListener("resize", update); };
  }, [tr]);
  if (!data) return null;
  const all = data.map((s) => `## ${s.title}\n${s.rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`).join("\n\n");
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-graphite text-sm">{tr ? "Bu bilgiler yalnızca senin ekranında gösterilir; hiçbir yere gönderilmez. Destek ekiplerine hata bildirirken kopyalayıp yapıştırabilirsin." : "Shown only on your screen and never sent anywhere. Copy it into a support ticket when reporting a bug."}</p>
        <CopyButton text={all} />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {data.map((s) => <Box key={s.title} title={s.title}><ResultRows rows={s.rows} /></Box>)}
      </div>
    </div>
  );
}
