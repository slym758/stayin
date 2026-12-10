import { defineTool } from "@/core/define";

export default defineTool({
  id: "extract-urls",
  category: "text",
  icon: "link",
  slug: {
    tr: "metinden-link-cikar",
    en: "extract-urls"
  },
  name: {
    tr: "Metinden bağlantıları çıkar",
    en: "Extract URLs"
  },
  summary: {
    tr: "Metindeki bütün web adreslerini liste halinde al",
    en: "Pull every web address out of text as a list"
  },
  keywords: {
    tr: [
      "link çıkar",
      "url bul",
      "bağlantıları listele",
      "metinden link"
    ],
    en: [
      "extract urls",
      "find links",
      "url extractor",
      "get links from text"
    ]
  },
  howItWorks: {
    tr: "http:// ve https:// ile başlayan adresler bulunur; cümle sonundaki nokta, virgül ya da kapanan parantez adrese dahil edilmez. Tekrarları çıkarabilir, sonucu sıralayabilirsin. HTML kaynağında, e-postalarda ya da sohbet dökümlerinde dağılmış bağlantıları toplamak için.",
    en: "Addresses starting with http:// or https:// are found; a trailing full stop, comma or closing bracket is not included. Remove duplicates and sort if you like. For collecting links scattered in HTML source, emails or chat logs."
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
