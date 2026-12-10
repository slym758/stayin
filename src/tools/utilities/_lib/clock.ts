"use client";

import { useEffect, useRef, useState } from "react";

/** Re-render on every animation frame while `on` is true; returns performance.now(). */
export function useTicker(on: boolean, everyMs = 0): number {
  const [now, setNow] = useState(0);
  const last = useRef(0);
  useEffect(() => {
    if (!on) return;
    let id = 0;
    const loop = (t: number) => {
      if (t - last.current >= everyMs) { last.current = t; setNow(t); }
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [on, everyMs]);
  return now;
}

export const pad2 = (n: number) => String(Math.floor(n)).padStart(2, "0");
/** 3723456 ms -> "1:02:03.45" (hours only when needed). */
export function clockText(ms: number, centis = true): string {
  const t = Math.max(0, ms);
  const h = Math.floor(t / 3600e3), m = Math.floor((t % 3600e3) / 60e3), s = Math.floor((t % 60e3) / 1e3), cs = Math.floor((t % 1e3) / 10);
  return `${h ? `${h}:${pad2(m)}` : pad2(m)}:${pad2(s)}${centis ? `.${pad2(cs)}` : ""}`;
}

/** A short beep made with WebAudio — no sound files needed. */
export function beep(times = 3, freq = 880) {
  try {
    const ctx = new AudioContext();
    for (let i = 0; i < times; i++) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = freq;
      o.connect(g).connect(ctx.destination);
      const t0 = ctx.currentTime + i * 0.35;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.4, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.25);
      o.start(t0);
      o.stop(t0 + 0.3);
    }
    setTimeout(() => ctx.close(), times * 400 + 200);
  } catch { /* audio unavailable */ }
}

export function notify(title: string, body: string) {
  if (typeof Notification !== "undefined" && Notification.permission === "granted") new Notification(title, { body });
}
