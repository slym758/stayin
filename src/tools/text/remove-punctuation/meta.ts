import { defineTool } from "@/core/define";

export default defineTool({
  id: "remove-punctuation",
  category: "text",
  icon: "txPunct",
  slug: {
    tr: "noktalama-isaretlerini-kaldir",
    en: "remove-punctuation"
  },
  name: {
    tr: "Noktalama işaretlerini kaldır",
    en: "Remove punctuation"
  },
  summary: {
    tr: "Metindeki nokta, virgül ve simgeleri temizle",
    en: "Strip periods, commas and symbols from text"
  },
  keywords: {
    tr: [
      "noktalama kaldır",
      "işaretleri sil",
      "sadece harf"
    ],
    en: [
      "remove punctuation",
      "strip symbols",
      "letters only"
    ]
  },
  howItWorks: {
    tr: "Metindeki tüm noktalama işaretleri ve simgeler silinir, ardından kalan çift boşluklar teke indirilir. Kesme işareti (Ali'nin) istenirse korunur, rakamlar da istenirse silinir. Kelime analizi ve veri temizliği için.",
    en: "All punctuation and symbols are removed and leftover double spaces collapsed. Apostrophes (don't) can be kept and digits removed too. For word analysis and data cleanup."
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
