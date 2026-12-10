import { defineTool } from "@/core/define";

export default defineTool({
  id: "slug-generator",
  category: "text",
  icon: "slug",
  slug: {
    tr: "slug-olustur",
    en: "slug-generator"
  },
  name: {
    tr: "URL slug oluştur",
    en: "Slug generator"
  },
  summary: {
    tr: "Başlıkları temiz, Türkçe karaktersiz web adreslerine çevir",
    en: "Turn titles into clean URL slugs"
  },
  keywords: {
    tr: [
      "slug oluştur",
      "seo url",
      "türkçe karakter temizle",
      "link adı"
    ],
    en: [
      "slug generator",
      "url slug",
      "seo friendly url",
      "permalink"
    ]
  },
  howItWorks: {
    tr: "ç, ğ, ı, ö, ş, ü gibi harfler c, g, i, o, s, u'ya, aksanlı harfler düz hallerine çevrilir; noktalama ve boşluklar seçtiğin ayırıcıya (tire, alt çizgi, nokta) dönüşür, baştaki ve sondaki ayırıcılar atılır. Her satır ayrı slug olur, yani bir başlık listesini tek seferde çevirebilirsin.",
    en: "Letters like ç, ğ, ı, ö, ş, ü become c, g, i, o, s, u and accented letters lose their accents; punctuation and spaces become your separator (dash, underscore, dot) with none left at the ends. Each line becomes its own slug, so a list of titles converts in one go."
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
  chainable: true,
  featured: true
});
