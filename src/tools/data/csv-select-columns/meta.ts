import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-select-columns",
  category: "data",
  icon: "dtCsvCols",
  slug: {
    tr: "csv-sutun-sec",
    en: "csv-select-columns"
  },
  name: {
    tr: "CSV sütun seç ve sırala",
    en: "Select and reorder CSV columns"
  },
  summary: {
    tr: "İstediğin sütunları istediğin sırayla al ya da çıkar",
    en: "Keep the columns you want, in your order, or drop some"
  },
  keywords: {
    tr: [
      "csv sütun sil",
      "sütun sırası değiştir",
      "csv sütun çıkar"
    ],
    en: [
      "select csv columns",
      "reorder columns",
      "remove csv columns"
    ]
  },
  howItWorks: {
    tr: "Almak istediğin sütunları ad ya da numarayla virgülle yaz; çıktı yalnızca o sütunları yazdığın sırayla içerir. \"Çıkar\" seçeneğiyle yazdığın sütunlar silinir, diğerleri kalır. Ad eşleşmesi büyük-küçük harfe duyarlı değildir.",
    en: "List the columns you want by name or number, comma separated; the output has only those, in your order. With \"remove\" the listed columns are dropped instead. Names match case-insensitively."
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
