/** Pure sample-level audio processing on Float32 channel arrays (−1…1). */

export type Channels = Float32Array[];

export const dbToGain = (db: number) => 10 ** (db / 20);
export const gainToDb = (g: number) => (g > 0 ? 20 * Math.log10(g) : -Infinity);

export function peak(ch: Channels): number {
  let p = 0;
  for (const c of ch) for (let i = 0; i < c.length; i++) { const a = Math.abs(c[i]); if (a > p) p = a; }
  return p;
}

export function rms(ch: Channels): number {
  let s = 0, n = 0;
  for (const c of ch) { for (let i = 0; i < c.length; i++) s += c[i] * c[i]; n += c.length; }
  return n ? Math.sqrt(s / n) : 0;
}

/** Multiply by a gain, hard-limiting to ±1 so loud boosts do not wrap. */
export function applyGain(ch: Channels, gain: number): Channels {
  return ch.map((c) => c.map((v) => Math.max(-1, Math.min(1, v * gain))));
}

/** Scale so the loudest sample hits `targetDb` (e.g. −1 dBFS). */
export function normalize(ch: Channels, targetDb = -1): Channels {
  const p = peak(ch);
  return p ? applyGain(ch, dbToGain(targetDb) / p) : ch;
}

export const reverse = (ch: Channels): Channels => ch.map((c) => c.slice().reverse());

export function toMono(ch: Channels): Channels {
  if (ch.length === 1) return ch;
  const out = new Float32Array(ch[0].length);
  for (const c of ch) for (let i = 0; i < out.length; i++) out[i] += c[i] / ch.length;
  return [out];
}

/** Linear fade in/out over the given seconds. `curve` "exp" sounds more natural. */
export function fade(ch: Channels, rate: number, inS: number, outS: number, curve: "linear" | "exp" = "linear"): Channels {
  const fi = Math.round(inS * rate), fo = Math.round(outS * rate);
  const shape = (t: number) => (curve === "exp" ? t * t : t);
  return ch.map((c) => {
    const o = c.slice();
    const n = o.length;
    for (let i = 0; i < Math.min(fi, n); i++) o[i] *= shape(i / fi);
    for (let i = 0; i < Math.min(fo, n); i++) o[n - 1 - i] *= shape(i / fo);
    return o;
  });
}

/** Drop stretches quieter than `thresholdDb` lasting at least `minS`, keeping `padS` of each edge. */
export function removeSilence(ch: Channels, rate: number, thresholdDb = -45, minS = 0.5, padS = 0.1): Channels {
  const thr = dbToGain(thresholdDb), win = Math.max(1, Math.round(rate * 0.01));
  const n = ch[0].length, frames = Math.ceil(n / win);
  const loud = new Uint8Array(frames);
  for (let f = 0; f < frames; f++) {
    let p = 0;
    for (const c of ch) for (let i = f * win; i < Math.min(n, (f + 1) * win); i++) p = Math.max(p, Math.abs(c[i]));
    loud[f] = p >= thr ? 1 : 0;
  }
  const minF = Math.round(minS * rate / win), padF = Math.round(padS * rate / win);
  const keep = new Uint8Array(frames).fill(1);
  for (let f = 0; f < frames;) {
    if (loud[f]) { f++; continue; }
    let e = f;
    while (e < frames && !loud[e]) e++;
    if (e - f >= minF) {
      const from = f === 0 ? 0 : f + padF, to = e === frames ? frames : e - padF;
      for (let k = from; k < to; k++) keep[k] = 0;
    }
    f = e;
  }
  let len = 0;
  for (let f = 0; f < frames; f++) if (keep[f]) len += Math.min(n, (f + 1) * win) - f * win;
  return ch.map((c) => {
    const o = new Float32Array(len);
    let j = 0;
    for (let f = 0; f < frames; f++) if (keep[f]) { const a = f * win, b = Math.min(n, a + win); o.set(c.subarray(a, b), j); j += b - a; }
    return o;
  });
}

/** Linear-interpolation resample by `factor` (>1 = faster and higher, like a tape). */
export function resample(ch: Channels, factor: number): Channels {
  return ch.map((c) => {
    const len = Math.max(1, Math.floor(c.length / factor));
    const o = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      const x = i * factor, k = Math.floor(x), t = x - k;
      o[i] = (c[k] ?? 0) * (1 - t) + (c[k + 1] ?? c[k] ?? 0) * t;
    }
    return o;
  });
}

/** Join clips; mono clips are duplicated to match stereo ones. Optional silence gap in seconds. */
export function concat(clips: Channels[], rate: number, gapS = 0): Channels {
  const nch = Math.max(...clips.map((c) => c.length));
  const gap = Math.round(gapS * rate);
  const total = clips.reduce((s, c) => s + c[0].length, 0) + gap * (clips.length - 1);
  const out = Array.from({ length: nch }, () => new Float32Array(total));
  let at = 0;
  clips.forEach((clip, i) => {
    for (let ch = 0; ch < nch; ch++) out[ch].set(clip[Math.min(ch, clip.length - 1)], at);
    at += clip[0].length + (i < clips.length - 1 ? gap : 0);
  });
  return out;
}

/* ---------- generators ---------- */

export type Wave = "sine" | "square" | "triangle" | "sawtooth";

export function osc(wave: Wave, phase: number): number {
  const p = phase - Math.floor(phase);
  switch (wave) {
    case "sine": return Math.sin(2 * Math.PI * p);
    case "square": return p < 0.5 ? 1 : -1;
    case "triangle": return 1 - 4 * Math.abs(p - 0.5);
    case "sawtooth": return 2 * p - 1;
  }
}

/** Tone from f0 to f1 Hz (equal = steady; log sweep otherwise), with 10 ms edges to avoid clicks. */
export function tone(wave: Wave, f0: number, f1: number, seconds: number, rate: number, gain = 0.5, log = true): Float32Array {
  const n = Math.round(seconds * rate), o = new Float32Array(n);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const f = f0 === f1 ? f0 : log ? f0 * (f1 / f0) ** t : f0 + (f1 - f0) * t;
    o[i] = osc(wave, phase) * gain;
    phase += f / rate;
  }
  return fade([o], rate, 0.01, 0.01)[0];
}

/** Seeded white, pink (Voss–McCartney-ish filter) or brown noise. */
export function noise(kind: "white" | "pink" | "brown", seconds: number, rate: number, gain = 0.4, seed = 1): Float32Array {
  const n = Math.round(seconds * rate), o = new Float32Array(n);
  let s = seed >>> 0 || 1;
  const rnd = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) / 4294967296) * 2 - 1; };
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
  for (let i = 0; i < n; i++) {
    const w = rnd();
    if (kind === "white") o[i] = w;
    else if (kind === "pink") {
      b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
      o[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
    } else { last = (last + 0.02 * w) / 1.02; o[i] = last * 3.5; }
  }
  return fade(normalize([o], gainToDb(gain)), rate, 0.02, 0.02)[0];
}

export const DTMF: Record<string, [number, number]> = {
  "1": [697, 1209], "2": [697, 1336], "3": [697, 1477], A: [697, 1633],
  "4": [770, 1209], "5": [770, 1336], "6": [770, 1477], B: [770, 1633],
  "7": [852, 1209], "8": [852, 1336], "9": [852, 1477], C: [852, 1633],
  "*": [941, 1209], "0": [941, 1336], "#": [941, 1477], D: [941, 1633],
};

/** Telephone keypad tones for a digit string; other characters become a pause. */
export function dtmf(digits: string, rate: number, toneS = 0.12, gapS = 0.08): Float32Array {
  const parts: Float32Array[] = [];
  for (const d of digits.toUpperCase()) {
    const f = DTMF[d];
    const t = new Float32Array(Math.round(toneS * rate));
    if (f) {
      const a = tone("sine", f[0], f[0], toneS, rate, 0.35), b = tone("sine", f[1], f[1], toneS, rate, 0.35);
      for (let i = 0; i < t.length; i++) t[i] = a[i] + b[i];
    }
    parts.push(t, new Float32Array(Math.round(gapS * rate)));
  }
  return concat(parts.map((p) => [p]), rate)[0] ?? new Float32Array(0);
}

/** Left/right sine pair whose difference is the beat frequency. */
export function binaural(carrier: number, beat: number, seconds: number, rate: number, gain = 0.4): Channels {
  return [tone("sine", carrier - beat / 2, carrier - beat / 2, seconds, rate, gain), tone("sine", carrier + beat / 2, carrier + beat / 2, seconds, rate, gain)];
}

export const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
/** Nearest note name for a frequency, e.g. 440 → "A4". */
export function noteName(f: number): string {
  const m = Math.round(12 * Math.log2(f / 440) + 69);
  return `${NOTE_NAMES[((m % 12) + 12) % 12]}${Math.floor(m / 12) - 1}`;
}

/** Feedback echo: each repeat is `delayS` later and `decay` times quieter; output is extended so the tail isn't cut. */
export function echo(ch: Channels, rate: number, delayS: number, decay: number, repeats = 6): Channels {
  const d = Math.max(1, Math.round(delayS * rate));
  return ch.map((c) => {
    const out = new Float32Array(c.length + d * repeats);
    out.set(c);
    for (let i = d; i < out.length; i++) out[i] += out[i - d] * decay * (i - d < c.length + d * (repeats - 1) ? 1 : 0);
    let m = 0;
    for (const v of out) m = Math.max(m, Math.abs(v));
    if (m > 1) for (let i = 0; i < out.length; i++) out[i] /= m;
    return out;
  });
}

/** Swap left and right (stereo only; mono is returned unchanged). */
export const swapChannels = (ch: Channels): Channels => (ch.length >= 2 ? [ch[1], ch[0], ...ch.slice(2)] : ch);

/** Repeat the clip `times` times back to back. */
export function loop(ch: Channels, times: number): Channels {
  const n = Math.max(1, Math.round(times));
  return ch.map((c) => {
    const out = new Float32Array(c.length * n);
    for (let i = 0; i < n; i++) out.set(c, i * c.length);
    return out;
  });
}

/** Two-pole (biquad, Q≈0.707) low- or high-pass filter, RBJ cookbook. */
export function filter(ch: Channels, rate: number, kind: "low" | "high", cutoff: number): Channels {
  const w = (2 * Math.PI * Math.min(cutoff, rate * 0.45)) / rate, cw = Math.cos(w), a = Math.sin(w) / (2 * Math.SQRT1_2);
  const b0 = kind === "low" ? (1 - cw) / 2 : (1 + cw) / 2, b1 = kind === "low" ? 1 - cw : -(1 + cw), b2 = b0;
  const a0 = 1 + a, a1 = -2 * cw, a2 = 1 - a;
  return ch.map((c) => {
    const out = new Float32Array(c.length);
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < c.length; i++) {
      const x = c[i], y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
      out[i] = y; x2 = x1; x1 = x; y2 = y1; y1 = y;
    }
    return out;
  });
}
