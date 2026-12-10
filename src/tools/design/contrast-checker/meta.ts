import { defineTool } from "@/core/define";

export default defineTool({
  id: "contrast-checker",
  category: "design",
  icon: "dsContrast",
  slug: {
    tr: "renk-kontrast-kontrol",
    en: "contrast-checker"
  },
  name: {
    tr: "Renk kontrastı denetleyici",
    en: "Colour contrast checker"
  },
  summary: {
    tr: "Yazı ve arka plan WCAG AA/AAA'yı geçiyor mu?",
    en: "Do your text and background pass WCAG AA/AAA?"
  },
  keywords: {
    tr: [
      "kontrast oranı",
      "erişilebilirlik renk",
      "wcag kontrast"
    ],
    en: [
      "contrast checker",
      "wcag contrast",
      "accessible colors"
    ]
  },
  howItWorks: {
    tr: "Yazı ve arka plan rengini seç; WCAG 2 kontrast oranı hesaplanır ve normal metin, büyük metin ve arayüz öğeleri için AA ve AAA sonuçları gösterilir. Geçmiyorsa, tonunu koruyarak eşiği geçen en yakın yazı rengini önerir.",
    en: "Pick text and background colours to get the WCAG 2 contrast ratio and AA and AAA results for normal text, large text and UI parts. If it fails, the closest text colour of the same hue that passes is suggested."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});
