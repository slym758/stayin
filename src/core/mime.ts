import type { MimePattern } from "./types";

/** "image/*" matches "image/png"; "*\/*" matches anything; exact otherwise. */
export function matchesMime(pattern: MimePattern, type: string): boolean {
  if (pattern === "*/*") return true;
  const [pMain, pSub] = pattern.toLowerCase().split("/");
  const [tMain, tSub] = type.toLowerCase().split(";")[0].trim().split("/");
  if (pMain !== tMain && pMain !== "*") return false;
  return pSub === "*" || pSub === tSub || tSub === "*";
}

export function acceptsFile(accepts: MimePattern[], file: { type: string }): boolean {
  return accepts.some((p) => matchesMime(p, file.type || "application/octet-stream"));
}

/** Can anything `produces` makes be opened by something that `accepts`? */
export function canConnect(produces: MimePattern[], accepts: MimePattern[]): boolean {
  return produces.some((out) => accepts.some((inp) => matchesMime(inp, out) || matchesMime(out, inp)));
}

/** Value for <input type="file" accept="…">. */
export function toAcceptAttribute(accepts: MimePattern[]): string {
  return accepts.includes("*/*") ? "" : accepts.join(",");
}
