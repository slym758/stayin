import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { decodeAudio } from "../audio-trimmer/run";
import type { Channels } from "./dsp";
import { encodeWav } from "./wav";

export const channelsOf = (b: AudioBuffer): Channels => Array.from({ length: b.numberOfChannels }, (_, i) => b.getChannelData(i).slice());

export const wavFile = (ch: Channels, rate: number, name: string) => new File([encodeWav(ch, rate) as BlobPart], name, { type: "audio/wav" });

/** File-per-file audio effect: decode → process channels → WAV. */
export function audioRun<O>(defaults: O, suffix: string, fx: (ch: Channels, rate: number, o: O) => Channels) {
  return defineRun<O>({
    defaults,
    async run(files, o, ctx) {
      const out: File[] = [];
      for (const [i, f] of files.entries()) {
        const buf = await decodeAudio(f);
        out.push(wavFile(fx(channelsOf(buf), buf.sampleRate, o), buf.sampleRate, renameFor(f.name, "audio/wav", suffix)));
        ctx?.onProgress?.((i + 1) / files.length);
      }
      return out;
    },
  });
}
