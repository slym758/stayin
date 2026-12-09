import { expect, it } from "vitest";
import { encodeWav, formatTime, sliceChannels } from "./wav";

it("writes a valid stereo WAV header and samples", () => {
  const wav = encodeWav([new Float32Array([0, 1]), new Float32Array([-1, 0.5])], 8000);
  const v = new DataView(wav.buffer);
  expect(new TextDecoder().decode(wav.slice(0, 4))).toBe("RIFF");
  expect(v.getUint16(22, true)).toBe(2);
  expect(v.getUint32(24, true)).toBe(8000);
  expect(v.getUint32(40, true)).toBe(8);
  expect([v.getInt16(44, true), v.getInt16(46, true), v.getInt16(48, true)]).toEqual([0, -32768, 32767]);
});

it("slices seconds and fades", () => {
  const data = new Float32Array(10).fill(1);
  const buf = { numberOfChannels: 1, sampleRate: 10, length: 10, getChannelData: () => data };
  const [out] = sliceChannels(buf, 0.2, 0.7, 0.2);
  expect(out.length).toBe(5);
  expect(Array.from(out)).toEqual([0, 0.5, 1, 1, 1]);
  expect(formatTime(75.25)).toBe("1:15.3");
});
