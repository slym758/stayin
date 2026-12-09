import { defineTool } from "@/core/define";

export default defineTool({
  id: "word-counter",
  category: "text",
  icon: "letters",
  slug: { tr: "kelime-sayaci", en: "word-counter" },
  name: { tr: "Kelime sayacı", en: "Word counter" },
  summary: {
    tr: "Kelime, karakter, cümle ve okuma süresini yazarken say",
    en: "Count words, characters, sentences and reading time as you type",
  },
  keywords: {
    tr: ["karakter sayacı", "kelime say", "okuma süresi", "harf", "cümle"],
    en: ["character count", "count words", "reading time", "letters", "sentences"],
  },
  howItWorks: {
    tr: "Metin, tarayıcının dil kurallarını bilen kelime bölücüsüyle ayrılır; bu yüzden Türkçe ve diğer dillerde doğru sayar. Okuma süresi dakikada 200 kelimeye göre hesaplanır.",
    en: "Text is split with the browser's language-aware word segmenter, so it counts correctly in Turkish and other languages. Reading time assumes 200 words a minute.",
  },
  io: { accepts: ["text/plain"], produces: [] },
  chainable: false,
  featured: true,
});
