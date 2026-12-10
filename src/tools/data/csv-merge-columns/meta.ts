import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-merge-columns",
  category: "data",
  icon: "merge",
  slug: {
    tr: "csv-sutun-birlestir",
    en: "csv-column-merger"
  },
  name: {
    tr: "CSV sütunlarını birleştir",
    en: "Column merger"
  },
  summary: {
    tr: "Birden çok sütunu tek sütunda birleştir",
    en: "Join columns into one with a separator"
  },
  keywords: {
    tr: [
      "sütun birleştir",
      "ad soyad birleştir",
      "csv birleştir"
    ],
    en: [
      "merge columns",
      "join csv columns",
      "combine columns"
    ]
  },
  howItWorks: {
    tr: "Seçtiğin sütunlar (virgülle, adıyla ya da numarasıyla) araya koyduğun metinle birleştirilip yeni bir sütun olur; boş hücreler atlanır. Eski sütunları koruyabilir ya da silebilirsin. Adres, ad-soyad ya da kod alanlarını birleştirmek için.",
    en: "The columns you list (comma separated, by name or number) are joined with your separator into a new column, skipping empty cells. Keep or drop the originals. For combining address, name or code fields."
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
