import { defineTool } from "@/core/define";

export default defineTool({
  id: "strikethrough-text",
  category: "text",
  icon: "strike",
  slug: {
    tr: "ustu-cizili-yazi",
    en: "strikethrough-text"
  },
  name: {
    tr: "Üstü çizili yazı",
    en: "Strikethrough text"
  },
  summary: {
    tr: "S̶t̶r̶i̶k̶e̶ gibi üstü çizili yazı oluştur",
    en: "Make s̶t̶r̶i̶k̶e̶ through text"
  },
  keywords: {
    tr: [
      "üstü çizili",
      "çizgili yazı",
      "strikethrough"
    ],
    en: [
      "strikethrough text",
      "cross out text",
      "strike text generator"
    ]
  },
  howItWorks: {
    tr: "Her karakterin ardına Unicode'un birleşik üstü çizme işareti (U+0336) eklenir; harfler değişmez, bu yüzden metin aranabilir kalır. Fiyat indirimlerini göstermek ya da esprili düzeltmeler yapmak için. Bazı yazı tiplerinde çizgi kesik görünebilir.",
    en: "A combining strike mark (U+0336) is added after each character; letters stay the same so the text remains searchable. For showing price cuts or playful corrections. In some fonts the line looks broken."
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
