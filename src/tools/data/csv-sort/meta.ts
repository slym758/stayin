import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-sort",
  category: "data",
  icon: "dtCsvSort",
  slug: {
    tr: "csv-sirala",
    en: "sort-csv"
  },
  name: {
    tr: "CSV sırala",
    en: "Sort CSV"
  },
  summary: {
    tr: "Tabloyu bir sütuna göre metin, sayı ya da tarih olarak sırala",
    en: "Sort a table by a column as text, number or date"
  },
  keywords: {
    tr: [
      "csv sıralama",
      "tabloyu sırala",
      "sütuna göre sırala"
    ],
    en: [
      "sort csv",
      "sort by column",
      "order csv rows"
    ]
  },
  howItWorks: {
    tr: "Sütun adını ya da numarasını seç, artan veya azalan sıra belirle. Sütunun sayı, tarih ya da metin olduğu otomatik anlaşılır; Türkçe harf sırası doğru uygulanır, boş hücreler sona gider. Başlık satırı yerinde kalır.",
    en: "Choose a column by name or number and the order. Numbers, dates and text are detected automatically, language-aware ordering is used and empty cells go last. The header row stays on top."
  },
  io: {
    accepts: [
      "text/csv",
      "text/plain"
    ],
    produces: [
      "text/csv"
    ]
  },
  chainable: true
});
