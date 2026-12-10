import { defineTool } from "@/core/define";

export default defineTool({
  id: "italic-text-generator",
  category: "text",
  icon: "italic",
  slug: {
    tr: "italik-yazi-olusturucu",
    en: "italic-text-generator"
  },
  name: {
    tr: "İtalik yazı oluşturucu",
    en: "Italic text generator"
  },
  summary: {
    tr: "Biçimlendirme olmayan yerlerde de çalışan 𝘪𝘵𝘢𝘭𝘪𝘬 yazı",
    en: "𝘐𝘵𝘢𝘭𝘪𝘤 Unicode text that works without formatting"
  },
  keywords: {
    tr: [
      "italik yazı",
      "eğik yazı",
      "instagram italik"
    ],
    en: [
      "italic text generator",
      "italic font copy paste",
      "unicode italic"
    ]
  },
  howItWorks: {
    tr: "Harfler Unicode italik matematik harfleriyle değiştirilir; düz metin kabul eden her yere yapıştırılabilir. Kitap ya da film adlarını vurgulamak, biyografilere stil katmak için. Aksanlı harfler aksanlarını korur.",
    en: "Letters are swapped for Unicode italic math letters and paste anywhere plain text goes. Good for emphasising titles or styling bios. Accented letters keep their accents."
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
