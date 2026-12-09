"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { takeHandoff } from "@/core/handoff";
import { Dropzone } from "@/components/tool/Dropzone";
import { ResultFiles } from "@/components/tool/ResultFiles";
import { Slider } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { useTool } from "@/components/CatalogProvider";
import type { ToolUiProps } from "@/components/tool/types";
import { encodeWav, formatTime, sliceChannels } from "../_lib/wav";
import { decodeAudio } from "./run";

const copy = {
  tr: { start: "Başlangıç", end: "Bitiş", fadeIn: "Yumuşak giriş", fadeOut: "Yumuşak çıkış", play: "Seçimi dinle", stop: "Durdur", save: "WAV olarak kaydet", length: "Seçim", decoding: "Ses açılıyor…", failed: "Bu dosyanın sesi açılamadı.", other: "Başka dosya" },
  en: { start: "Start", end: "End", fadeIn: "Fade in", fadeOut: "Fade out", play: "Play selection", stop: "Stop", save: "Save as WAV", length: "Selection", decoding: "Opening audio…", failed: "Could not open the audio in this file.", other: "Another file" },
};

/** Peak per pixel column, for a light waveform drawing. */
function peaks(buf: AudioBuffer, columns: number): number[] {
  const data = buf.getChannelData(0);
  const step = Math.max(1, Math.floor(data.length / columns));
  return Array.from({ length: columns }, (_, i) => {
    let max = 0;
    for (let j = i * step; j < Math.min(data.length, (i + 1) * step); j += 16) max = Math.max(max, Math.abs(data[j]));
    return max;
  });
}

export default function AudioTrimmer({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const meta = useTool(toolId);
  const [file, setFile] = useState<File | null>(() => takeHandoff(toolId)?.[0] ?? null);
  const [buf, setBuf] = useState<AudioBuffer | null>(null);
  const [failed, setFailed] = useState(false);
  const [range, setRange] = useState<[number, number]>([0, 0]);
  const [fade, setFade] = useState<[number, number]>([0, 0]);
  const [out, setOut] = useState<File | null>(null);
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const srcRef = useRef<AudioBufferSourceNode | null>(null);

  useEffect(() => {
    let live = true;
    if (file) decodeAudio(file).then((b) => { if (live) { setBuf(b); setRange([0, b.duration]); } }, () => live && setFailed(true));
    return () => { live = false; };
  }, [file]);

  const wave = useMemo(() => (buf ? peaks(buf, 300) : []), [buf]);
  const stop = () => { srcRef.current?.stop(); srcRef.current = null; setPlaying(false); };
  useEffect(() => () => { srcRef.current?.stop(); void ctxRef.current?.close(); }, []);

  if (!file) return <Dropzone accepts={meta.accepts} onFiles={(f) => setFile(f[0])} />;
  if (failed) return <p role="alert" className="text-danger">{c.failed}</p>;
  if (!buf) return <p aria-live="polite">{c.decoding}</p>;

  const [a, b] = range;
  const d = buf.duration;
  const play = () => {
    stop();
    const ctx = (ctxRef.current ??= new AudioContext());
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    src.onended = () => setPlaying(false);
    src.start(0, a, b - a);
    srcRef.current = src;
    setPlaying(true);
  };
  const save = () => {
    const wav = encodeWav(sliceChannels(buf, a, b, fade[0], fade[1]), buf.sampleRate);
    setOut(new File([wav as BlobPart], file.name.replace(/\.[^.]+$/, "") + "-trim.wav", { type: "audio/wav" }));
  };

  return (
    <div className="space-y-5">
      <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="bg-chalk border-ink h-28 w-full rounded-[12px] border-[1.5px]" aria-hidden="true">
        <rect x={(a / d) * 300} width={((b - a) / d) * 300} height="60" className="fill-orange/20" />
        {wave.map((p, i) => <rect key={i} x={i} y={30 - p * 28} width="0.7" height={Math.max(0.5, p * 56)} className={i / 300 >= a / d && i / 300 <= b / d ? "fill-ink" : "fill-graphite/40"} />)}
      </svg>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label={c.start} value={a} min={0} max={d} step={0.1} display={formatTime} onChange={(v) => { setOut(null); setRange([Math.min(v, b - 0.1), b]); }} />
        <Slider label={c.end} value={b} min={0} max={d} step={0.1} display={formatTime} onChange={(v) => { setOut(null); setRange([a, Math.max(v, a + 0.1)]); }} />
        <Slider label={c.fadeIn} value={fade[0]} min={0} max={5} step={0.5} display={(v) => `${v} s`} onChange={(v) => { setOut(null); setFade([v, fade[1]]); }} />
        <Slider label={c.fadeOut} value={fade[1]} min={0} max={5} step={0.5} display={(v) => `${v} s`} onChange={(v) => { setOut(null); setFade([fade[0], v]); }} />
      </div>
      <p className="text-sm"><span className="font-medium">{c.length}:</span> <span className="font-mono">{formatTime(b - a)}</span></p>
      <div className="flex flex-wrap gap-2">
        <Button onClick={playing ? stop : play}>{playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}{playing ? c.stop : c.play}</Button>
        <Button variant="primary" onClick={save}>{c.save}</Button>
        <Button onClick={() => { stop(); setFile(null); setBuf(null); setOut(null); setFailed(false); }}>{c.other}</Button>
      </div>
      {out && <ResultFiles toolId={toolId} inputs={[file]} outputs={[out]} />}
    </div>
  );
}
