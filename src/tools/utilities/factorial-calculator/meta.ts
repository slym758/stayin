import { defineTool } from "@/core/define";

export default defineTool({
  id: "factorial-calculator",
  category: "utilities",
  icon: "x",
  slug: {
    tr: "faktoriyel-hesapla",
    en: "factorial-calculator"
  },
  name: {
    tr: "Faktöriyel hesaplayıcı",
    en: "Factorial calculator"
  },
  summary: {
    tr: "n! değerini büyük sayılarda da tam hesapla",
    en: "Exact n! even for huge numbers"
  },
  keywords: {
    tr: [
      "faktöriyel",
      "n!",
      "permütasyon"
    ],
    en: [
      "factorial calculator",
      "n factorial",
      "big factorial"
    ]
  },
  howItWorks: {
    tr: "n! = 1 × 2 × … × n, BigInt ile tam olarak hesaplanır; 5000!'e kadar bütün basamaklar elde edilir. Basamak sayısı ve sondaki sıfır sayısı da gösterilir.",
    en: "n! = 1 × 2 × … × n is computed exactly with BigInt, giving every digit up to 5000!. The number of digits and trailing zeros are shown too."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
