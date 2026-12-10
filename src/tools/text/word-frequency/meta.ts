import { defineTool } from "@/core/define";

export default defineTool({
  id: "word-frequency",
  category: "text",
  icon: "txFreq",
  slug: {
    tr: "kelime-sikligi",
    en: "word-frequency-counter"
  },
  name: {
    tr: "Kelime sıklığı",
    en: "Word frequency counter"
  },
  summary: {
    tr: "Metinde en çok geçen kelimeler ve oranları",
    en: "Most used words in a text and their share"
  },
  keywords: {
    tr: [
      "kelime sıklığı",
      "en çok kullanılan kelimeler",
      "anahtar kelime yoğunluğu"
    ],
    en: [
      "word frequency",
      "keyword density",
      "most common words"
    ]
  },
  howItWorks: {
    tr: "Metni yapıştır; kelimeler küçük harfe çevrilip sayılır ve en sık geçenler adet ve yüzdeyle listelenir. Kısa bağlaçları ayıklamak için en kısa kelime uzunluğunu ayarla. Sonuç sekmeyle ayrıldığı için tabloya yapıştırılabilir.",
    en: "Paste text; words are lowercased and counted, and the most frequent are listed with count and share. Set a minimum word length to skip short filler words. Output is tab-separated, so it pastes into a spreadsheet."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv",
      "text/markdown",
      "text/html"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
