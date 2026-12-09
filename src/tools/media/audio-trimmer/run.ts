import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { encodeWav, sliceChannels } from "../_lib/wav";

export async function decodeAudio(file: Blob): Promise<AudioBuffer> {
  const ctx = new OfflineAudioContext(1, 1, 44100);
  return ctx.decodeAudioData(await file.arrayBuffer());
}

/** `end` of 0 means "to the end". */
export default defineRun<{ start: number; end: number; fadeIn: number; fadeOut: number }>({
  defaults: { start: 0, end: 0, fadeIn: 0, fadeOut: 0 },
  async run(files, o) {
    return Promise.all(
      files.map(async (f) => {
        const buf = await decodeAudio(f);
        const wav = encodeWav(sliceChannels(buf, o.start, o.end || buf.duration, o.fadeIn, o.fadeOut), buf.sampleRate);
        return new File([wav as BlobPart], renameFor(f.name, "audio/wav", o.start || o.end ? "-trim" : ""), { type: "audio/wav" });
      }),
    );
  },
});
