export interface TextStats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  readingMinutes: number;
}

const WORDS_PER_MINUTE = 200;

export function countText(text: string, locale: string): TextStats {
  const words = [...new Intl.Segmenter(locale, { granularity: "word" }).segment(text)].filter((s) => s.isWordLike).length;
  const sentences = [...new Intl.Segmenter(locale, { granularity: "sentence" }).segment(text)].filter((s) => s.segment.trim()).length;
  const graphemes = [...new Intl.Segmenter(locale, { granularity: "grapheme" }).segment(text)];
  return {
    words,
    characters: graphemes.length,
    charactersNoSpaces: graphemes.filter((g) => !/\s/.test(g.segment)).length,
    sentences,
    paragraphs: text.split(/\n\s*\n/).filter((p) => p.trim()).length,
    readingMinutes: words === 0 ? 0 : Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
  };
}
