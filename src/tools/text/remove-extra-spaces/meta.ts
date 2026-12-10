import { defineTool } from "@/core/define";

export default defineTool({
  id: "remove-extra-spaces",
  category: "text",
  icon: "spaces",
  slug: {
    tr: "fazla-bosluklari-sil",
    en: "remove-extra-spaces"
  },
  name: {
    tr: "Fazla boşlukları sil",
    en: "Remove extra spaces"
  },
  summary: {
    tr: "Art arda gelen boşlukları teke indir",
    en: "Collapse runs of spaces into one"
  },
  keywords: {
    tr: [
      "fazla boşluk sil",
      "çift boşluk",
      "boşlukları düzelt"
    ],
    en: [
      "remove extra spaces",
      "double spaces",
      "collapse whitespace"
    ]
  },
  howItWorks: {
    tr: "İki ya da daha fazla boşluk tek boşluğa indirilir, satır başı/sonu kırpılır ve noktalama işaretlerinden önceki boşluk ('kelime .') kaldırılır. İstersen sekmeler de boşluğa çevrilir. Satır sonları korunur.",
    en: "Two or more spaces become one, lines are trimmed and the space before punctuation ('word .') is removed. Tabs can be turned into spaces too. Line breaks are kept."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv",
      "text/markdown",
      "text/html"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
