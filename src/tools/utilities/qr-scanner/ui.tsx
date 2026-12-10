"use client";

import { useEffect, useRef, useState } from "react";
import jsQR from "jsqr";
import { useI18n } from "@/i18n/client";
import { CopyButton } from "@/components/ui/CopyButton";
import { ResultRows } from "@/components/tool/Panels";
import { describePayload } from "./payload";

type Detector = { detect: (src: CanvasImageSource) => Promise<{ rawValue: string; format: string }[]> };
declare global { interface Window { BarcodeDetector?: new (o?: { formats: string[] }) => Detector } }

function detector(): Detector | null {
  try { return window.BarcodeDetector ? new window.BarcodeDetector() : null; } catch { return null; }
}

async function decodeCanvas(cv: HTMLCanvasElement, det: Detector | null): Promise<{ text: string; format: string } | null> {
  if (det) {
    try { const r = await det.detect(cv); if (r[0]) return { text: r[0].rawValue, format: r[0].format }; } catch { /* fall back */ }
  }
  const ctx = cv.getContext("2d", { willReadFrequently: true })!;
  const img = ctx.getImageData(0, 0, cv.width, cv.height);
  const q = jsQR(img.data, img.width, img.height, { inversionAttempts: "attemptBoth" });
  return q ? { text: q.data, format: "qr_code" } : null;
}

export default function QrScanner() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const [cam, setCam] = useState(false);
  const [res, setRes] = useState<{ text: string; format: string } | null>(null);
  const [msg, setMsg] = useState("");

  const stop = () => { stream.current?.getTracks().forEach((t) => t.stop()); stream.current = null; setCam(false); };
  useEffect(() => stop, []);

  useEffect(() => {
    if (!cam) return;
    let live = true;
    const det = detector();
    const tick = async () => {
      const v = video.current, cv = canvas.current;
      if (!live || !v || !cv) return;
      if (v.readyState >= 2) {
        cv.width = v.videoWidth; cv.height = v.videoHeight;
        cv.getContext("2d", { willReadFrequently: true })!.drawImage(v, 0, 0);
        const r = await decodeCanvas(cv, det);
        if (r && live) { setRes(r); stop(); navigator.vibrate?.(80); return; }
      }
      if (live) setTimeout(tick, 150);
    };
    void tick();
    return () => { live = false; };
  }, [cam]);

  const start = async () => {
    setMsg(""); setRes(null);
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      setCam(true);
      requestAnimationFrame(() => { if (video.current) { video.current.srcObject = stream.current; void video.current.play(); } });
    } catch { setMsg(tr ? "Kameraya erişilemedi. İzin verdiğinden emin ol ya da görsel yükle." : "Couldn't open the camera. Check the permission or upload an image."); }
  };

  const fromFile = async (f: Blob) => {
    stop(); setMsg(""); setRes(null);
    const bmp = await createImageBitmap(f).catch(() => null);
    if (!bmp) { setMsg(tr ? "Görsel açılamadı." : "Couldn't open that image."); return; }
    const cv = canvas.current!;
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    cv.width = Math.round(bmp.width * scale); cv.height = Math.round(bmp.height * scale);
    cv.getContext("2d", { willReadFrequently: true })!.drawImage(bmp, 0, 0, cv.width, cv.height);
    const r = await decodeCanvas(cv, detector());
    if (r) setRes(r); else setMsg(tr ? "Görselde okunabilir bir kod bulunamadı. Kodun net ve tamamen görünür olduğundan emin ol." : "No readable code found. Make sure the code is sharp and fully visible.");
  };

  useEffect(() => {
    const paste = (e: ClipboardEvent) => { const f = [...(e.clipboardData?.files ?? [])].find((x) => x.type.startsWith("image/")); if (f) void fromFile(f); };
    addEventListener("paste", paste);
    return () => removeEventListener("paste", paste);
  });

  const info = res ? describePayload(res.text, locale) : null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="space-y-3">
        <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[14px] border-[1.5px] border-ink bg-ink/5">
          <video ref={video} muted playsInline className={`size-full object-cover ${cam ? "" : "hidden"}`} />
          {cam && <div className="pointer-events-none absolute inset-[18%] rounded-[18px] border-4 border-white/90 shadow-[0_0_0_999px_rgba(0,0,0,0.35)]" aria-hidden />}
          {!cam && <p className="text-graphite p-6 text-center text-sm">{tr ? "Kamerayı aç, görsel yükle ya da ekran görüntüsünü Ctrl+V ile yapıştır." : "Open the camera, upload an image or paste a screenshot with Ctrl+V."}</p>}
        </div>
        <canvas ref={canvas} className="hidden" />
        <div className="flex flex-wrap gap-2">
          {cam ? <button type="button" onClick={stop} className="rounded-full bg-ink px-5 py-2.5 font-medium text-paper">{tr ? "Kamerayı kapat" : "Stop camera"}</button>
            : <button type="button" onClick={() => void start()} className="rounded-full bg-[#FF5B1F] px-5 py-2.5 font-medium text-white">📷 {tr ? "Kamerayla tara" : "Scan with camera"}</button>}
          <label className="cursor-pointer rounded-full border-[1.5px] border-ink px-5 py-2.5 font-medium">{tr ? "Görsel seç" : "Choose image"}
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.currentTarget.files?.[0]; if (f) void fromFile(f); e.currentTarget.value = ""; }} />
          </label>
        </div>
        {msg && <p role="alert" className="text-danger text-sm">{msg}</p>}
      </div>
      <div aria-live="polite" className="space-y-3">
        {res && info ? (
          <>
            <section className="rounded-[12px] border-[1.5px] border-ink bg-[#FCE3D6] p-4 text-[#1A1915]">
              <div className="mb-1 flex items-center justify-between gap-2"><span className="text-sm font-semibold">{info.kind} · {res.format.replace(/_/g, " ").toUpperCase()}</span><CopyButton text={res.text} compact /></div>
              <pre className="font-mono text-sm break-all whitespace-pre-wrap">{res.text}</pre>
            </section>
            {info.rows.length > 0 && <ResultRows rows={info.rows} />}
            {info.url && (
              <p className="text-sm">{tr ? "Bağlantı: " : "Link: "}<a href={info.url} target="_blank" rel="noopener noreferrer nofollow" className="font-mono break-all text-[#FF5B1F] underline">{info.url}</a><br /><span className="text-graphite">{tr ? "Açmadan önce adresi kontrol et; QR kodlar sahte sitelere yönlendirebilir." : "Check the address before opening; QR codes can point to fake sites."}</span></p>
            )}
          </>
        ) : <p className="text-graphite text-sm">{tr ? "Okunan içerik burada görünür. Görsel ve kamera görüntüsü cihazından çıkmaz." : "The decoded content shows here. Images and camera frames never leave your device."}</p>}
      </div>
    </div>
  );
}
