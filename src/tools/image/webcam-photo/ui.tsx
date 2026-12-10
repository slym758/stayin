"use client";

import { useEffect, useRef, useState } from "react";
import { Camera } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { Choice, Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { ResultFiles } from "@/components/tool/ResultFiles";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { start: "Kamerayı aç", shoot: "Fotoğraf çek", camera: "Kamera", mirror: "Ayna görüntüsü", timer: "Zamanlayıcı", off: "Yok", denied: "Kameraya izin verilmedi ya da kamera bulunamadı.", unsupported: "Bu tarayıcı kameraya erişemiyor.", privacy: "Görüntü yalnızca bu sekmede işlenir; hiçbir kare kaydedilmez ya da gönderilmez.", format: "Biçim", clear: "Çekilenleri temizle" },
  en: { start: "Turn on camera", shoot: "Take photo", camera: "Camera", mirror: "Mirror image", timer: "Timer", off: "Off", denied: "Camera access was not allowed or no camera was found.", unsupported: "This browser cannot access the camera.", privacy: "The picture is processed only in this tab; no frame is stored or sent.", format: "Format", clear: "Clear photos" },
};

export default function WebcamPhoto({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const [on, setOn] = useState(false);
  const [error, setError] = useState("");
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [device, setDevice] = useState("");
  const [mirror, setMirror] = useState(true);
  const [timer, setTimer] = useState(0);
  const [count, setCount] = useState(0);
  const [format, setFormat] = useState<"image/jpeg" | "image/png">("image/jpeg");
  const [shots, setShots] = useState<File[]>([]);

  const stop = () => stream.current?.getTracks().forEach((t) => t.stop());
  useEffect(() => stop, []);

  const open = async (id = device) => {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia) return setError(c.unsupported);
    stop();
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { deviceId: id ? { exact: id } : undefined, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false });
      stream.current = s;
      video.current!.srcObject = s;
      await video.current!.play();
      setOn(true);
      setDevices((await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "videoinput"));
      setDevice(s.getVideoTracks()[0]?.getSettings().deviceId ?? "");
    } catch {
      setError(c.denied);
    }
  };

  const capture = async () => {
    const v = video.current!;
    const canvas = document.createElement("canvas");
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    const g = canvas.getContext("2d")!;
    if (mirror) {
      g.translate(canvas.width, 0);
      g.scale(-1, 1);
    }
    g.drawImage(v, 0, 0);
    const blob = await new Promise<Blob>((res) => canvas.toBlob((b) => res(b!), format, 0.92));
    const stamp = new Date().toISOString().slice(0, 19).replace(/[T:]/g, "-");
    setShots((p) => [new File([blob], `webcam-${stamp}.${format === "image/png" ? "png" : "jpg"}`, { type: format }), ...p]);
  };

  const shoot = () => {
    if (!timer) return void capture();
    let n = timer;
    setCount(n);
    const t = setInterval(() => {
      n--;
      setCount(n);
      if (n <= 0) {
        clearInterval(t);
        void capture();
      }
    }, 1000);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="order-2 min-w-0 space-y-6 lg:order-1">
        <div className="relative overflow-hidden rounded-[12px] border-[1.5px] border-ink bg-[#1A1915]">
          <video ref={video} playsInline muted className={`aspect-video w-full object-contain ${mirror ? "-scale-x-100" : ""} ${on ? "" : "hidden"}`} />
          {!on && (
            <div className="grid aspect-video place-items-center p-6 text-center text-[#F3EEE4]">
              <div className="space-y-4">
                <Camera className="mx-auto" size={40} aria-hidden="true" />
                <Button variant="primary" onClick={() => void open()}>{c.start}</Button>
                {error && <p role="alert" className="text-sm">{error}</p>}
                <p className="text-xs opacity-75">{c.privacy}</p>
              </div>
            </div>
          )}
          {count > 0 && <div className="pointer-events-none absolute inset-0 grid place-items-center font-mono text-8xl font-bold text-white drop-shadow-lg" aria-live="assertive">{count}</div>}
        </div>
        {shots.length > 0 && <ResultFiles toolId={toolId} inputs={[]} outputs={shots} />}
      </div>
      <aside className="order-1 space-y-5 self-start rounded-[12px] border-[1.5px] border-ink bg-chalk p-4 lg:order-2">
        <Button className="w-full" variant="primary" disabled={!on || count > 0} onClick={shoot}>
          <Camera size={18} aria-hidden="true" /> {c.shoot}
        </Button>
        {devices.length > 1 && (
          <Choice
            label={c.camera}
            value={device}
            onChange={(id) => {
              setDevice(id);
              void open(id);
            }}
            options={devices.map((d, i) => ({ value: d.deviceId, label: d.label || `${c.camera} ${i + 1}` }))}
          />
        )}
        <Toggle label={c.mirror} checked={mirror} onChange={setMirror} />
        <Choice label={c.timer} value={timer} onChange={setTimer} options={[0, 3, 5, 10].map((v) => ({ value: v, label: v ? `${v} s` : c.off }))} />
        <Choice label={c.format} value={format} onChange={setFormat} options={[{ value: "image/jpeg", label: "JPG" }, { value: "image/png", label: "PNG" }]} />
        {shots.length > 0 && <Button className="w-full" onClick={() => setShots([])}>{c.clear}</Button>}
      </aside>
    </div>
  );
}
