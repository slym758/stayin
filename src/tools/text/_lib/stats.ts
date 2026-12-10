export interface FullStats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  letters: number;
  bytes: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  blankLines: number;
  longestLine: number;
  uniqueWords: number;
  avgWordLength: number;
  avgSentenceWords: number;
  longestSentenceWords: number;
  readingSeconds: number;
  speakingSeconds: number;
}

export const READ_WPM = 230;
export const SPEAK_WPM = 140;

export function fullStats(text: string, locale: string): FullStats {
  const segW = [...new Intl.Segmenter(locale, { granularity: "word" }).segment(text)].filter((s) => s.isWordLike).map((s) => s.segment);
  const sentences = [...new Intl.Segmenter(locale, { granularity: "sentence" }).segment(text)].map((s) => s.segment).filter((s) => s.trim());
  const graphemes = [...new Intl.Segmenter(locale, { granularity: "grapheme" }).segment(text)].map((g) => g.segment);
  const lines = text ? text.split(/\r?\n/) : [];
  const wordCounts = sentences.map((s) => [...new Intl.Segmenter(locale, { granularity: "word" }).segment(s)].filter((x) => x.isWordLike).length);
  const words = segW.length;
  return {
    words,
    characters: graphemes.length,
    charactersNoSpaces: graphemes.filter((g) => !/\s/.test(g)).length,
    letters: graphemes.filter((g) => /\p{L}/u.test(g)).length,
    bytes: new TextEncoder().encode(text).length,
    sentences: sentences.length,
    paragraphs: text.split(/\n\s*\n/).filter((p) => p.trim()).length,
    lines: lines.length,
    blankLines: lines.filter((l) => !l.trim()).length,
    longestLine: lines.reduce((m, l) => Math.max(m, [...l].length), 0),
    uniqueWords: new Set(segW.map((w) => w.toLocaleLowerCase(locale))).size,
    avgWordLength: words ? segW.reduce((s, w) => s + [...w].length, 0) / words : 0,
    avgSentenceWords: sentences.length ? words / sentences.length : 0,
    longestSentenceWords: wordCounts.reduce((m, n) => Math.max(m, n), 0),
    readingSeconds: Math.round((words / READ_WPM) * 60),
    speakingSeconds: Math.round((words / SPEAK_WPM) * 60),
  };
}

export function duration(sec: number, locale: string): string {
  if (sec < 60) return locale === "tr" ? `${sec} sn` : `${sec} sec`;
  const m = Math.floor(sec / 60), s = sec % 60;
  if (m < 60) return locale === "tr" ? `${m} dk ${s} sn` : `${m} min ${s} sec`;
  return locale === "tr" ? `${Math.floor(m / 60)} sa ${m % 60} dk` : `${Math.floor(m / 60)} h ${m % 60} min`;
}
