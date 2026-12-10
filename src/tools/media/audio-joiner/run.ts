import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { decodeAudio } from "../audio-trimmer/run";
import { channelsOf, wavFile } from "../_lib/audioRun";
import { concat } from "../_lib/dsp";

/** All clips are decoded at the same rate by the audio engine, so they can be joined directly. */
export default defineRun<{ gap: number }>({
  defaults: { gap: 0 },
  async run(files, o, ctx) {
    const clips = [];
    let rate = 44100;
    for (const [i, f] of files.entries()) {
      const b = await decodeAudio(f);
      rate = b.sampleRate;
      clips.push(channelsOf(b));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return [wavFile(concat(clips, rate, o.gap), rate, renameFor(files[0].name, "audio/wav", "-joined"))];
  },
});
