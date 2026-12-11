import { describe, expect, it } from "vitest";
import { applyGain, binaural, concat, dbToGain, dtmf, fade, noise, normalize, noteName, peak, removeSilence, resample, reverse, rms, toMono, tone } from "./dsp";

const R = 8000;
const arr = (...v: number[]) => Float32Array.from(v);

describe("dsp", () => {
  it("gain, normalise, reverse, mono", () => {
    expect(dbToGain(-6)).toBeCloseTo(0.501, 3);
    expect(Array.from(applyGain([arr(0.5, -0.8)], 2)[0])).toEqual([1, -1]);
    expect(peak(normalize([arr(0.25, -0.5)], 0))).toBeCloseTo(1, 5);
    expect(Array.from(reverse([arr(1, 2, 3)])[0])).toEqual([3, 2, 1]);
    expect(Array.from(toMono([arr(1, 0), arr(0, 1)])[0])).toEqual([0.5, 0.5]);
  });
  it("fades", () => {
    const f = fade([new Float32Array(R).fill(1)], R, 0.5, 0.5)[0];
    expect(f[0]).toBe(0);
    expect(f[R / 2]).toBeCloseTo(1, 3);
    expect(f[R - 1]).toBe(0);
  });
  it("removes long silences only", () => {
    const loud = tone("sine", 440, 440, 0.5, R, 0.5);
    const clip = concat([[loud], [new Float32Array(R)], [loud], [new Float32Array(R / 10)], [loud]], R)[0];
    const out = removeSilence([clip], R, -40, 0.5, 0.1)[0];
    // 1 s gap shrinks to 0.2 s (two pads), 0.1 s gap stays
    expect(out.length / R).toBeCloseTo(1.5 + 0.2 + 0.1, 1);
  });
  it("resamples and joins", () => {
    expect(resample([new Float32Array(1000)], 2)[0].length).toBe(500);
    const j = concat([[arr(1, 1)], [arr(2), arr(3)]], R, 0);
    expect(j.length).toBe(2);
    expect(Array.from(j[0])).toEqual([1, 1, 2]);
    expect(Array.from(j[1])).toEqual([1, 1, 3]);
  });
  it("generates signals", () => {
    const t = tone("sine", 440, 440, 1, R, 0.5);
    expect(t.length).toBe(R);
    expect(rms([t])).toBeCloseTo(0.5 / Math.SQRT2, 1);
    for (const k of ["white", "pink", "brown"] as const) expect(peak([noise(k, 0.5, R, 0.4)])).toBeCloseTo(0.4, 2);
    expect(dtmf("12", R).length).toBe(Math.round(0.2 * R) * 2);
    expect(binaural(200, 10, 0.1, R)).toHaveLength(2);
    expect(noteName(440)).toBe("A4");
    expect(noteName(261.63)).toBe("C4");
  });
});

describe("effects", async () => {
  const { echo, swapChannels, loop, filter } = await import("./dsp");
  it("echo extends and repeats", () => {
    const imp = new Float32Array(100); imp[0] = 1;
    const [e] = echo([imp], 100, 0.1, 0.5, 3);
    expect(e.length).toBe(130);
    expect(e[10]).toBeCloseTo(0.5); expect(e[20]).toBeCloseTo(0.25);
  });
  it("swaps, loops and filters", () => {
    const l = new Float32Array([1]), r = new Float32Array([2]);
    expect(swapChannels([l, r])[0][0]).toBe(2);
    expect(loop([new Float32Array([1, 2])], 3)[0]).toEqual(new Float32Array([1, 2, 1, 2, 1, 2]));
    const sig = tone("sine", 3000, 3000, 0.5, R);
    const low = filter([sig], R, "low", 200)[0];
    expect(rms([low.subarray(400)])).toBeLessThan(rms([sig]) * 0.1);
  });
});
