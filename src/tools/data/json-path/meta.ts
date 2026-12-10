import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-path",
  category: "data",
  icon: "search",
  slug: {
    tr: "jsonpath-test",
    en: "jsonpath-tester"
  },
  name: {
    tr: "JSONPath test aracı",
    en: "JSONPath tester"
  },
  summary: {
    tr: "JSON'u $.magaza.kitaplar[*].ad gibi ifadelerle sorgula",
    en: "Query JSON with expressions like $.store.book[*].title"
  },
  keywords: {
    tr: [
      "jsonpath",
      "json sorgu",
      "json filtre"
    ],
    en: [
      "jsonpath tester",
      "json query",
      "jsonpath online"
    ]
  },
  howItWorks: {
    tr: "Desteklenen sözdizimi: $ kök, .anahtar, ['anahtar'], [0], [-1], [*], .. (her düzeyde ara), [0,2], [1:3] dilimleri ve [?(@.fiyat < 100)] filtreleri (==, !=, <, >, <=, >=, =~). Sonuç eşleşen değerlerin JSON dizisidir; ifadeyi değiştirdikçe güncellenir.",
    en: "Supported: $ root, .key, ['key'], [0], [-1], [*], .. (search every level), [0,2], [1:3] slices and [?(@.price < 100)] filters (==, !=, <, >, <=, >=, =~). The result is a JSON array of matches and updates as you edit."
  },
  io: {
    accepts: [
      "application/json",
      "text/plain"
    ],
    produces: [
      "application/json"
    ]
  },
  chainable: true
});
