import { textRun } from "@/core/text-run";

export type UrlMode = "encode" | "encode-url" | "decode";

export function urlCode(text: string, mode: UrlMode): string {
  if (mode === "encode") return encodeURIComponent(text);
  if (mode === "encode-url") return encodeURI(text);
  return decodeURIComponent(text.replace(/\+/g, " "));
}

export default textRun<{ mode: UrlMode }>({ mode: "decode" }, (t, o) => urlCode(t, o.mode));
