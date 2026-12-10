import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-to-tsv",
  category: "data",
  icon: "table",
  slug: {
    tr: "csvden-tsv",
    en: "csv-to-tsv"
  },
  name: {
    tr: "CSV'den TSV'ye",
    en: "CSV to TSV"
  },
  summary: {
    tr: "Virgülle ayrılmış veriyi sekmeyle ayrılmışa çevir",
    en: "Comma-separated to tab-separated"
  },
  keywords: {
    tr: [
      "csv tsv",
      "sekmeli metin",
      "tsv çevir"
    ],
    en: [
      "csv to tsv",
      "comma to tab",
      "tsv converter"
    ]
  },
  howItWorks: {
    tr: "CSV tırnak kurallarına göre doğru okunur (\"Ankara, Çankaya\" tek hücre kalır) ve sekmeyle ayrılmış metin olarak yazılır; hücre içindeki sekme ve satır sonları boşluğa çevrilir. Sonucu doğrudan Excel ya da Google Sheets'e yapıştırabilirsin.",
    en: "CSV is read with proper quoting (\"Wilmslow, Cheshire\" stays one cell) and written tab-separated; tabs and line breaks inside cells become spaces. Paste the result straight into Excel or Google Sheets."
  },
  io: {
    accepts: [
      "text/csv",
      "text/plain"
    ],
    produces: [
      "text/tab-separated-values"
    ]
  },
  chainable: true
});
