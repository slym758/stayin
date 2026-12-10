import { defineTool } from "@/core/define";

export default defineTool({
  id: "strip-html-tags",
  category: "text",
  icon: "code",
  slug: {
    tr: "html-etiketlerini-sil",
    en: "strip-html-tags"
  },
  name: {
    tr: "HTML etiketlerini sil",
    en: "Strip HTML tags"
  },
  summary: {
    tr: "HTML'den yalnızca okunabilir metni al",
    en: "Get plain readable text from HTML"
  },
  keywords: {
    tr: [
      "html temizle",
      "etiket sil",
      "html'den metin",
      "html to text"
    ],
    en: [
      "strip html",
      "remove html tags",
      "html to text",
      "clean html"
    ]
  },
  howItWorks: {
    tr: "Bütün etiketler kaldırılır; script ve style blokları içerikleriyle birlikte atılır, &amp; gibi karakter kodları gerçek karakterlere çevrilir. Paragraf ve satır sonlarını korursan liste öğeleri • ile başlar ve metnin düzeni okunur kalır. Kod hiçbir zaman çalıştırılmaz.",
    en: "All tags are removed; script and style blocks are dropped with their content and entities like &amp; become real characters. Keeping breaks preserves paragraphs and starts list items with •, so the text stays readable. No code is ever run."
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
