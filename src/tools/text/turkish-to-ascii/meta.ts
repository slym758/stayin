import { defineTool } from "@/core/define";

export default defineTool({
  id: "turkish-to-ascii",
  category: "text",
  icon: "txTrAscii",
  slug: {
    tr: "turkce-karakter-temizle",
    en: "turkish-characters-to-ascii"
  },
  name: {
    tr: "Türkçe karakterleri İngilizceye çevir",
    en: "Turkish characters to ASCII"
  },
  summary: {
    tr: "ç ğ ı ö ş ü harflerini c g i o s u yap",
    en: "Turn ç ğ ı ö ş ü into c g i o s u"
  },
  keywords: {
    tr: [
      "türkçe karakter kaldır",
      "türkçe karaktersiz yazma",
      "ç ş ğ değiştir"
    ],
    en: [
      "remove turkish characters",
      "turkish to ascii",
      "transliterate turkish"
    ]
  },
  howItWorks: {
    tr: "Metindeki Türkçe harfler (ç, ğ, ı, İ, ö, ş, ü ve şapkalı â, î, û) en yakın Latin karşılıklarına çevrilir; büyük-küçük harf korunur. Türkçe karakter kabul etmeyen formlar, SMS, dosya adları ve eski sistemler için.",
    en: "Turkish letters (ç, ğ, ı, İ, ö, ş, ü and circumflexed â, î, û) become their nearest plain Latin letters, keeping case. For forms that reject them, SMS, file names and older systems."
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
