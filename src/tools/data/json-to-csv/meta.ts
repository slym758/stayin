import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-to-csv",
  category: "data",
  icon: "table",
  slug: {
    tr: "jsondan-csv",
    en: "json-to-csv"
  },
  name: {
    tr: "JSON'dan CSV'ye",
    en: "JSON to CSV"
  },
  summary: {
    tr: "JSON dizisini hesap tablosuna dönüştür",
    en: "Turn a JSON array into a spreadsheet"
  },
  keywords: {
    tr: [
      "json csv",
      "json excel",
      "json tabloya"
    ],
    en: [
      "json to csv",
      "json to excel",
      "convert json to csv"
    ]
  },
  howItWorks: {
    tr: "Bir nesne dizisinin bütün anahtarları sütun başlığı olur; iç içe nesneler istersen adres.sehir gibi ayrı sütunlara açılır. Virgül, tırnak ve satır sonu içeren hücreler CSV kurallarına göre tırnaklanır. Excel'de Türkçe ayarlar için noktalı virgül ayırıcısını seç.",
    en: "Every key in an array of objects becomes a column; nested objects can be expanded into columns like address.city. Cells with commas, quotes or line breaks are quoted per the CSV rules. Pick semicolons for Excel in regions that use comma decimals."
  },
  io: {
    accepts: [
      "application/json",
      "text/plain"
    ],
    produces: [
      "text/csv"
    ]
  },
  chainable: true
});
