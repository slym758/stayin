import { defineTool } from "@/core/define";

export default defineTool({
  id: "roman-numerals",
  category: "utilities",
  icon: "landmark",
  slug: {
    tr: "roma-rakamlari-cevir",
    en: "roman-numeral-converter"
  },
  name: {
    tr: "Roma rakamı çevirici",
    en: "Roman numeral converter"
  },
  summary: {
    tr: "Sayıları Roma rakamına, Roma rakamlarını sayıya çevir",
    en: "Convert numbers to Roman numerals and back"
  },
  keywords: {
    tr: [
      "roma rakamı",
      "romen rakamları",
      "MMXXVI"
    ],
    en: [
      "roman numerals",
      "roman numeral converter",
      "number to roman"
    ]
  },
  howItWorks: {
    tr: "1 ile 3999 arasındaki sayılar Roma rakamına (2026 = MMXXVI), geçerli Roma rakamları sayıya çevrilir. Küçük harf kabul edilir; IIII gibi standart dışı yazımlar uyarı verir.",
    en: "Numbers 1 to 3999 become Roman numerals (2026 = MMXXVI) and valid numerals become numbers. Lowercase is fine; non-standard forms like IIII are flagged."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
