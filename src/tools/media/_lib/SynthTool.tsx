"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Download, Play, Square } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { downloadFile } from "@/core/files";
import { SplitLayout } from "@/components/tool/Panels";
import { Button } from "@/components/ui/Button";
import type { Channels } from "./dsp";
import { wavFile } from "./audioRun";

export const RATE = 44100;
const copy = {
  tr: { play: "Çal", stop: "Durdur", save: "WAV indir", warn: "Sesi düşük açıp başla; yüksek frekanslar ve gürültü kulağı yorabilir." },
  en: { play: "Play", stop: "Stop", save: "Download WAV", warn: "Start with the volume low; high tones and noise can be tiring." },
};

/** Generated sound: controls on the side, play/stop and WAV download. Re-renders the buffer when `render` changes. */
export function SynthTool({ controls, render, name, children, loop = false }: { controls: ReactNode; render: () => Channels; name: string; children?: ReactNode; loop?: boolean }) {
  const c = copy[useI18n().locale];
  const ctx = useRef<AudioContext | null>(null);
  const src = useRef<AudioBufferSourceNode | null>(null);
  const [playing, setPlaying] = useState(false);

  const stop = () => { src.current?.stop(); src.current = null; setPlaying(false); };
  useEffect(() => () => { src.current?.stop(); void ctx.current?.close(); }, []);

  function play() {
    stop();
    const ch = render();
    const ac = (ctx.current ??= new AudioContext());
    const buf = ac.createBuffer(ch.length, ch[0].length, RATE);
    ch.forEach((d, i) => buf.copyToChannel(d as Float32Array<ArrayBuffer>, i));
    const s = ac.createBufferSource();
    s.buffer = buf;
    s.loop = loop;
    s.connect(ac.destination);
    s.onended = () => { if (src.current === s) { src.current = null; setPlaying(false); } };
    s.start();
    src.current = s;
    setPlaying(true);
  }

  return (
    <SplitLayout aside={<>{controls}<p className="text-graphite text-xs">{c.warn}</p></>}>
      <div className="flex flex-wrap gap-2">
        {playing ? <Button variant="primary" onClick={stop}><Square className="size-4" />{c.stop}</Button> : <Button variant="primary" onClick={play}><Play className="size-4" />{c.play}</Button>}
        <Button onClick={() => { const f = wavFile(render(), RATE, `${name}.wav`); downloadFile(f, f.name); }}><Download className="size-4" />{c.save}</Button>
      </div>
      {children}
    </SplitLayout>
  );
}
