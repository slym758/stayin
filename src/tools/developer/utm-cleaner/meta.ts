import { defineTool } from "@/core/define";

export default defineTool({
  id: "utm-cleaner",
  category: "developer",
  icon: "tag",
  slug: {
    tr: "utm-temizleyici",
    en: "utm-cleaner"
  },
  name: {
    tr: "UTM parametrelerini sil",
    en: "UTM cleaner"
  },
  summary: {
    tr: "Linklerden yalnızca utm_ kampanya etiketlerini kaldır",
    en: "Remove only the utm_ campaign tags from links"
  },
  keywords: {
    tr: [
      "utm sil",
      "kampanya parametresi",
      "utm temizle"
    ],
    en: [
      "utm remover",
      "remove utm",
      "strip campaign parameters"
    ]
  },
  howItWorks: {
    tr: "Yalnızca utm_source, utm_medium, utm_campaign, utm_term ve utm_content gibi utm_ ile başlayan parametreler silinir; diğer bütün parametreler olduğu gibi kalır. Daha kapsamlı temizlik için 'Bağlantı izleyici temizleyici'yi kullan.",
    en: "Only parameters starting with utm_ (utm_source, utm_medium, utm_campaign, utm_term, utm_content) are removed; everything else is kept. For a deeper clean use the URL cleaner."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
