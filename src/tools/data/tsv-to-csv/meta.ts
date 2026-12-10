import { defineTool } from "@/core/define";

export default defineTool({
  id: "tsv-to-csv",
  category: "data",
  icon: "table",
  slug: {
    tr: "tsvden-csv",
    en: "tsv-to-csv"
  },
  name: {
    tr: "TSV'den CSV'ye",
    en: "TSV to CSV"
  },
  summary: {
    tr: "Sekmeyle ayrılmış veriyi doğru tırnaklanmış CSV'ye çevir",
    en: "Tab-separated to properly quoted CSV"
  },
  keywords: {
    tr: [
      "tsv csv",
      "excelden kopyala csv",
      "sekme virgül"
    ],
    en: [
      "tsv to csv",
      "tab to comma",
      "paste from excel to csv"
    ]
  },
  howItWorks: {
    tr: "Hesap tablosundan kopyalanan sekmeli veri CSV'ye çevrilir; virgül, tırnak ya da baş/son boşluğu olan hücreler tırnak içine alınır ve içteki tırnaklar ikilenir. Böylece hiçbir hücre yanlışlıkla bölünmez.",
    en: "Tab-separated data copied from a spreadsheet becomes CSV; cells containing commas, quotes or leading/trailing spaces are quoted with inner quotes doubled, so no cell is split by mistake."
  },
  io: {
    accepts: [
      "text/tab-separated-values",
      "text/plain"
    ],
    produces: [
      "text/csv"
    ]
  },
  chainable: true
});
