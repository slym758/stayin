import { defineTool } from "@/core/define";

export default defineTool({
  id: "modulo-calculator",
  category: "utilities",
  icon: "divide",
  slug: {
    tr: "mod-hesapla",
    en: "modulo-calculator"
  },
  name: {
    tr: "Mod (kalan) hesaplayıcı",
    en: "Modulo calculator"
  },
  summary: {
    tr: "Bölme işleminden kalanı ve bölümü bul",
    en: "Remainder and quotient of a division"
  },
  keywords: {
    tr: [
      "mod alma",
      "kalan bulma",
      "modüler aritmetik"
    ],
    en: [
      "modulo calculator",
      "remainder calculator",
      "mod operation"
    ]
  },
  howItWorks: {
    tr: "Matematiksel mod (her zaman pozitif kalan) ve tam bölüm hesaplanır. Programlama dillerindeki % işleci negatif sayılarda farklı sonuç verebildiği için JavaScript sonucu da ayrıca gösterilir.",
    en: "The mathematical modulo (always a non-negative remainder) and the integer quotient are shown. Because the % operator in programming languages differs for negatives, the JavaScript result is listed too."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
