import { defineTool } from "@/core/define";

export default defineTool({
  id: "cagr-calculator",
  category: "utilities",
  icon: "chartLine",
  slug: {
    tr: "cagr-hesapla",
    en: "cagr-calculator"
  },
  name: {
    tr: "CAGR (yıllık bileşik büyüme) hesaplayıcı",
    en: "CAGR calculator"
  },
  summary: {
    tr: "Başlangıç ve bitiş değerinden yıllık ortalama büyüme",
    en: "Average yearly growth from start and end values"
  },
  keywords: {
    tr: [
      "cagr",
      "yıllık büyüme",
      "ortalama getiri"
    ],
    en: [
      "cagr calculator",
      "compound annual growth rate",
      "annual growth"
    ]
  },
  howItWorks: {
    tr: "CAGR = (bitiş / başlangıç)^(1 / yıl) − 1. Dalgalı yıllar olsa bile bir yatırımın, cironun ya da kullanıcı sayısının ortalama ne hızla büyüdüğünü tek bir oranla gösterir; toplam büyüme ve kat da hesaplanır.",
    en: "CAGR = (end / start)^(1 / years) − 1. Even with bumpy years it shows in one rate how fast an investment, revenue or user count grew on average; total growth and the multiple are shown too."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
