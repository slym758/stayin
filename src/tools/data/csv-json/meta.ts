import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-json",
  category: "data",
  icon: "sheet",
  slug: { tr: "csv-json-donustur", en: "csv-to-json" },
  name: { tr: "CSV ↔ JSON dönüştür", en: "CSV ↔ JSON converter" },
  summary: { tr: "Excel'den çıkan CSV'yi JSON'a, JSON'u CSV'ye çevir", en: "Turn CSV from a spreadsheet into JSON, or JSON into CSV" },
  keywords: { tr: ["csv json", "json csv", "excel json", "tablo dönüştür", "noktalı virgül"], en: ["csv to json", "json to csv", "excel to json", "convert table"] },
  howItWorks: {
    tr: "Ayırıcı (virgül, noktalı virgül, sekme) otomatik bulunur; Türkçe Excel'in noktalı virgüllü CSV'leri de sorunsuz açılır. Tırnaklı alanlar ve hücre içindeki satır sonları korunur.",
    en: "The delimiter (comma, semicolon, tab) is detected for you, so semicolon CSVs from European Excel open fine. Quoted fields and line breaks inside cells are kept.",
  },
  io: { accepts: ["text/csv", "application/json", "text/plain"], produces: ["application/json", "text/csv"] },
  chainable: true,
});
