import { defineTool } from "@/core/define";

export default defineTool({
  id: "fraction-calculator",
  category: "utilities",
  icon: "pieChart",
  slug: {
    tr: "kesir-hesapla",
    en: "fraction-calculator"
  },
  name: {
    tr: "Kesir hesaplayıcı",
    en: "Fraction calculator"
  },
  summary: {
    tr: "Kesirlerde toplama, çıkarma, çarpma, bölme ve sadeleştirme",
    en: "Add, subtract, multiply, divide and simplify fractions"
  },
  keywords: {
    tr: [
      "kesir hesaplama",
      "kesir toplama",
      "kesir sadeleştirme"
    ],
    en: [
      "fraction calculator",
      "add fractions",
      "simplify fractions"
    ]
  },
  howItWorks: {
    tr: "Kesirleri 3/4, tam sayılı 1 1/2 ya da tam sayı olarak yaz; işlem yapılıp sonuç en sade hale getirilir, tam sayılı kesir ve ondalık karşılığı da gösterilir.",
    en: "Write fractions as 3/4, mixed 1 1/2 or whole numbers; the result is reduced to lowest terms and also given as a mixed number and a decimal."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
