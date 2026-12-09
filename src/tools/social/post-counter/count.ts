const URL_RE = /\bhttps?:\/\/[^\s]+|\b(?:[a-z0-9-]+\.)+(?:com|net|org|io|dev|app|co|tr|de|uk|tools|ai|me)(?:\/[^\s]*)?/gi;
const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

/** Code point ranges X counts as 1; everything else (CJK, emoji…) counts 2. */
function lightWeight(cp: number): boolean {
  return cp <= 0x10ff || (cp >= 0x2000 && cp <= 0x200d) || (cp >= 0x2010 && cp <= 0x201f) || (cp >= 0x2032 && cp <= 0x2037);
}

/** X (Twitter) weighted length: links count 23, emoji 2, CJK 2. */
export function xLength(text: string): number {
  let n = 0;
  const rest = text.normalize("NFC").replace(URL_RE, () => {
    n += 23;
    return "";
  });
  for (const { segment } of segmenter.segment(rest)) {
    if (/\p{Extended_Pictographic}/u.test(segment)) n += 2;
    else for (const ch of segment) n += lightWeight(ch.codePointAt(0)!) ? 1 : 2;
  }
  return n;
}

export const graphemes = (text: string) => [...segmenter.segment(text)].length;

export interface Platform { id: string; name: string; limit: number; count: (t: string) => number; preview?: number }

/** Character limits as published by each platform; they change now and then. */
export const PLATFORMS: Platform[] = [
  { id: "x", name: "X", limit: 280, count: xLength },
  { id: "threads", name: "Threads", limit: 500, count: graphemes },
  { id: "bluesky", name: "Bluesky", limit: 300, count: graphemes },
  { id: "instagram", name: "Instagram", limit: 2200, count: graphemes, preview: 125 },
  { id: "linkedin", name: "LinkedIn", limit: 3000, count: graphemes, preview: 210 },
  { id: "tiktok", name: "TikTok", limit: 4000, count: graphemes },
  { id: "facebook", name: "Facebook", limit: 63206, count: graphemes, preview: 125 },
  { id: "youtube-title", name: "YouTube title", limit: 100, count: graphemes, preview: 70 },
  { id: "meta-title", name: "Google title", limit: 60, count: graphemes },
  { id: "meta-desc", name: "Google description", limit: 160, count: graphemes },
];

export function hashtags(text: string): string[] {
  return [...new Set(text.match(/#[\p{L}\p{N}_]+/gu) ?? [])];
}
