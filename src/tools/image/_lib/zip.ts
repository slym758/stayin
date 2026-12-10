import { uniqueNames } from "@/tools/files/zip-create/run";

/** Pack files into one ZIP blob (fflate is loaded only when needed). */
export async function createZip(files: File[]): Promise<Blob> {
  const { zipSync } = await import("fflate");
  const names = uniqueNames(files.map((f) => f.name));
  const entries: Record<string, Uint8Array> = {};
  for (const [i, f] of files.entries()) entries[names[i]] = new Uint8Array(await f.arrayBuffer());
  return new Blob([zipSync(entries) as BlobPart], { type: "application/zip" });
}
