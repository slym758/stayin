import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-diff",
  category: "data",
  icon: "gitCompare",
  slug: {
    tr: "json-karsilastir",
    en: "json-diff"
  },
  name: {
    tr: "JSON karşılaştır",
    en: "JSON diff"
  },
  summary: {
    tr: "İki JSON arasındaki eklenen, silinen ve değişen alanları yoluyla gör",
    en: "See added, removed and changed fields between two JSON documents"
  },
  keywords: {
    tr: [
      "json karşılaştır",
      "json fark",
      "json diff"
    ],
    en: [
      "json diff",
      "compare json",
      "json compare online"
    ]
  },
  howItWorks: {
    tr: "Metin olarak değil yapı olarak karşılaştırılır: anahtar sırası ve girinti farkları yok sayılır, her fark $.ayarlar.tema gibi bir yolla eklendi, silindi ya da değişti olarak listelenir. Dizilerin sırasını önemsiz sayabilirsin. Fark raporunu tek tuşla kopyala.",
    en: "Compared as structure, not text: key order and indentation are ignored and each difference is listed with a path like $.settings.theme as added, removed or changed. Array order can be ignored. Copy the report in one click."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false,
  featured: true
});
