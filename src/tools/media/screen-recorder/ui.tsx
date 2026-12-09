"use client";

import { useEffect, useRef, useState } from "react";
import { Circle, Square } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { ResultFiles } from "@/components/tool/ResultFiles";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { start: "Kaydı başlat", stop: "Durdur", mic: "Mikrofonu da kaydet", recording: "Kaydediliyor", denied: "Ekran paylaşımına izin verilmedi.", unsupported: "Bu tarayıcı ekran kaydını desteklemiyor (telefonlarda genelde yoktur).", again: "Yeni kayıt" },
  en: { start: "Start recording", stop: "Stop", mic: "Also record the microphone", recording: "Recording", denied: "Screen sharing was not allowed.", unsupported: "This browser cannot record the screen (phones usually cannot).", again: "New recording" },
};

/** Best container the browser can record; MP4 where supported, else WebM. */
function pickType(): string {
  const types = ["video/mp4;codecs=avc1,mp4a", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm"];
  return types.find((t) => MediaRecorder.isTypeSupported(t)) ?? "";
}

export default function ScreenRecorder({ toolId }: ToolUiProps) {
  const { locale } = useI18n();
  const c = copy[locale];
  const [mic, setMic] = useState(false);
  const [state, setState] = useState<"idle" | "recording" | "done">("idle");
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [size, setSize] = useState(0);
  const [result, setResult] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const rec = useRef<MediaRecorder | null>(null);
  const streams = useRef<MediaStream[]>([]);

  useEffect(() => {
    if (state !== "recording") return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [state]);
  useEffect(() => () => { streams.current.forEach((s) => s.getTracks().forEach((t) => t.stop())); }, []);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  const start = async () => {
    setError("");
    if (!navigator.mediaDevices?.getDisplayMedia || typeof MediaRecorder === "undefined") return setError(c.unsupported);
    let screen: MediaStream;
    try {
      screen = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 30 }, audio: true });
    } catch {
      return setError(c.denied);
    }
    const tracks = [...screen.getTracks()];
    streams.current = [screen];
    if (mic) {
      try {
        const m = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true } });
        streams.current.push(m);
        // Mix screen and mic audio into one track.
        if (screen.getAudioTracks().length) {
          const ctx = new AudioContext();
          const dest = ctx.createMediaStreamDestination();
          ctx.createMediaStreamSource(screen).connect(dest);
          ctx.createMediaStreamSource(m).connect(dest);
          tracks.splice(0, tracks.length, ...screen.getVideoTracks(), ...dest.stream.getAudioTracks());
        } else tracks.push(...m.getAudioTracks());
      } catch { /* mic refused: record without it */ }
    }
    const type = pickType();
    const chunks: Blob[] = [];
    const r = new MediaRecorder(new MediaStream(tracks), type ? { mimeType: type } : undefined);
    r.ondataavailable = (e) => { if (e.data.size) { chunks.push(e.data); setSize((s) => s + e.data.size); } };
    r.onstop = () => {
      streams.current.forEach((s) => s.getTracks().forEach((t) => t.stop()));
      const base = r.mimeType.split(";")[0] || "video/webm";
      const blob = new Blob(chunks, { type: base });
      const stamp = new Date().toISOString().slice(0, 16).replace(/[T:]/g, "-");
      setResult(new File([blob], `screen-${stamp}.${base.includes("mp4") ? "mp4" : "webm"}`, { type: base }));
      setPreview(URL.createObjectURL(blob));
      setState("done");
    };
    // Stopping the share from the browser's own bar also ends the recording.
    screen.getVideoTracks()[0].addEventListener("ended", () => r.state !== "inactive" && r.stop());
    r.start(1000);
    rec.current = r;
    setSeconds(0);
    setSize(0);
    setState("recording");
  };

  const mmss = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  return (
    <div className="space-y-4">
      {state === "idle" && (
        <div className="bg-chalk border-ink space-y-4 rounded-[14px] border-[1.5px] p-6 text-center">
          <Button variant="primary" onClick={() => void start()}><Circle size={16} className="fill-current" aria-hidden="true" />{c.start}</Button>
          <div className="flex justify-center"><Toggle label={c.mic} checked={mic} onChange={setMic} /></div>
        </div>
      )}
      {state === "recording" && (
        <div className="bg-chalk border-ink flex flex-wrap items-center justify-center gap-4 rounded-[14px] border-[1.5px] p-6" aria-live="polite">
          <span className="text-danger flex items-center gap-2 font-semibold"><Circle size={12} className="animate-pulse fill-current" aria-hidden="true" />{c.recording}</span>
          <span className="font-mono">{mmss} · {formatBytes(size, locale)}</span>
          <Button variant="primary" onClick={() => rec.current?.stop()}><Square size={16} className="fill-current" aria-hidden="true" />{c.stop}</Button>
        </div>
      )}
      {error && <p role="alert" className="text-danger">{error}</p>}
      {state === "done" && result && (
        <>
          <video src={preview} controls className="border-ink max-h-[60vh] w-full rounded-[12px] border-[1.5px] bg-black" />
          <ResultFiles toolId={toolId} inputs={[]} outputs={[result]} />
          <Button onClick={() => { setResult(null); setState("idle"); }}>{c.again}</Button>
        </>
      )}
    </div>
  );
}
