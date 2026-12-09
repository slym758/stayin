/** 16-bit PCM WAV from planar float channels in [-1, 1]. */
export function encodeWav(channels: Float32Array[], sampleRate: number): Uint8Array {
  const n = channels[0]?.length ?? 0;
  const ch = channels.length;
  const dataSize = n * ch * 2;
  const buf = new ArrayBuffer(44 + dataSize);
  const v = new DataView(buf);
  const str = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, "RIFF");
  v.setUint32(4, 36 + dataSize, true);
  str(8, "WAVE");
  str(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, ch, true);
  v.setUint32(24, sampleRate, true);
  v.setUint32(28, sampleRate * ch * 2, true);
  v.setUint16(32, ch * 2, true);
  v.setUint16(34, 16, true);
  str(36, "data");
  v.setUint32(40, dataSize, true);
  let o = 44;
  for (let i = 0; i < n; i++) {
    for (let c = 0; c < ch; c++) {
      const s = Math.max(-1, Math.min(1, channels[c][i]));
      v.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      o += 2;
    }
  }
  return new Uint8Array(buf);
}

/** Copy [start, end) seconds out of an AudioBuffer, with optional fades in seconds. */
export function sliceChannels(buffer: { numberOfChannels: number; sampleRate: number; length: number; getChannelData(c: number): Float32Array }, start: number, end: number, fadeIn = 0, fadeOut = 0): Float32Array[] {
  const sr = buffer.sampleRate;
  const a = Math.max(0, Math.floor(start * sr));
  const b = Math.min(buffer.length, Math.ceil(end * sr));
  const fi = Math.floor(fadeIn * sr);
  const fo = Math.floor(fadeOut * sr);
  return Array.from({ length: buffer.numberOfChannels }, (_, c) => {
    const out = buffer.getChannelData(c).slice(a, Math.max(a, b));
    for (let i = 0; i < fi && i < out.length; i++) out[i] *= i / fi;
    for (let i = 0; i < fo && i < out.length; i++) out[out.length - 1 - i] *= i / fo;
    return out;
  });
}

export function formatTime(seconds: number): string {
  const s = Math.max(0, seconds);
  const m = Math.floor(s / 60);
  return `${m}:${(s - m * 60).toFixed(1).padStart(4, "0")}`;
}
