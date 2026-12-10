import { defineTool } from "@/core/define";

export default defineTool({
  id: "hashtag-formatter",
  category: "social",
  icon: "soHashtag",
  slug: {
    tr: "hashtag-duzenle",
    en: "hashtag-formatter"
  },
  name: {
    tr: "Hashtag düzenleyici",
    en: "Hashtag formatter"
  },
  summary: {
    tr: "Kelimeleri temiz, tekrarsız hashtag listesine çevir",
    en: "Turn words into a clean hashtag list without duplicates"
  },
  keywords: {
    tr: [
      "hashtag oluştur",
      "etiket listesi",
      "instagram hashtag"
    ],
    en: [
      "hashtag generator",
      "format hashtags",
      "instagram tags"
    ]
  },
  howItWorks: {
    tr: "Kelimeleri ya da dağınık etiketleri yapıştır; noktalama silinir, Türkçe harfler korunur, tekrarlar atılır ve başlarına # eklenir. Küçük harf ya da BaşHarfBüyük yazım seç, Instagram'ın 30 etiket sınırı için en fazla sayıyı belirle.",
    en: "Paste words or messy tags; punctuation is removed, accented letters are kept, duplicates dropped and # added. Choose lowercase or CapitalFirst and cap the count, e.g. at Instagram's 30-tag limit."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
