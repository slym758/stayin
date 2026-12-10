"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Square } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { Choice, Slider, Toggle } from "@/components/tool/controls";
import { SplitLayout } from "@/components/tool/Panels";
import { Button } from "@/components/ui/Button";

const copy = {
  tr: { bpm: "Tempo", beats: "Ölçü", accent: "İlk vuruşu vurgula", start: "Başlat", stop: "Durdur", tap: "Tempoya dokun", tempo: ["Largo", "Adagio", "Andante", "Moderato", "Allegro", "Presto"] },
  en: { bpm: "Tempo", beats: "Time signature", accent: "Accent the first beat", start: "Start", stop: "Stop", tap: "Tap tempo", tempo: ["Largo", "Adagio", "Andante", "Moderato", "Allegro", "Presto"] },
};
const tempoName = (bpm: number, names: string[]) => names[bpm < 60 ? 0 : bpm < 76 ? 1 : bpm < 108 ? 2 : bpm < 120 ? 3 : bpm < 168 ? 4 : 5];

export default function Metronome() {
  const c = copy[useI18n().locale];
  const [bpm, setBpm] = useState(100);
  const [beats, setBeats] = useState(4);
  const [accent, setAccent] = useState(true);
  const [running, setRunning] = useState(false);
  const [beat, setBeat] = useState(-1);
  const taps = useRef<number[]>([]);
  const cfg = useRef({ bpm, beats, accent });
  useEffect(() => { cfg.current = { bpm, beats, accent }; }, [bpm, beats, accent]);

  useEffect(() => {
    if (!running) return;
    const ac = new AudioContext();
    let next = ac.currentTime + 0.05, n = 0;
    // Look-ahead scheduler: timers are imprecise, the audio clock is not.
    const timer = setInterval(() => {
      while (next < ac.currentTime + 0.12) {
        const { bpm: b, beats: m, accent: a } = cfg.current;
        const first = n % m === 0;
        const o = ac.createOscillator(), g = ac.createGain();
        o.frequency.value = a && first ? 1500 : 1000;
        g.gain.setValueAtTime(0.5, next);
        g.gain.exponentialRampToValueAtTime(0.001, next + 0.05);
        o.connect(g).connect(ac.destination);
        o.start(next); o.stop(next + 0.06);
        const idx = n % m, at = next;
        setTimeout(() => setBeat(idx), Math.max(0, (at - ac.currentTime) * 1000));
        next += 60 / b; n++;
      }
    }, 25);
    return () => { clearInterval(timer); void ac.close(); setBeat(-1); };
  }, [running]);

  const tap = () => {
    const now = performance.now();
    taps.current = [...taps.current.filter((t) => now - t < 3000), now].slice(-6);
    if (taps.current.length >= 2) {
      const d = (taps.current.at(-1)! - taps.current[0]) / (taps.current.length - 1);
      setBpm(Math.min(240, Math.max(30, Math.round(60000 / d))));
    }
  };

  return (
    <SplitLayout
      aside={
        <>
          <Slider label={c.bpm} value={bpm} min={30} max={240} display={(v) => `${v} BPM`} onChange={setBpm} />
          <Choice label={c.beats} value={beats} onChange={setBeats} options={[2, 3, 4, 5, 6, 7].map((v) => ({ value: v, label: `${v}/4` }))} />
          <Toggle label={c.accent} checked={accent} onChange={setAccent} />
          <Button className="w-full" onClick={tap}>{c.tap}</Button>
        </>
      }
    >
      <div className="flex flex-col items-center gap-6 rounded-[12px] border-[1.5px] border-ink bg-chalk p-8">
        <p className="font-display text-6xl font-black">{bpm}</p>
        <p className="text-graphite">{tempoName(bpm, c.tempo)}</p>
        <div className="flex gap-3">
          {Array.from({ length: beats }, (_, i) => (
            <span key={i} className={`size-6 rounded-full border-[1.5px] border-ink transition-colors ${beat === i ? (i === 0 && accent ? "bg-orange" : "bg-ink") : ""}`} />
          ))}
        </div>
        <Button variant="primary" onClick={() => setRunning((r) => !r)}>{running ? <><Square className="size-4" />{c.stop}</> : <><Play className="size-4" />{c.start}</>}</Button>
      </div>
    </SplitLayout>
  );
}
