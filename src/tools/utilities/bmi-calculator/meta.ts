import { defineTool } from "@/core/define";

export default defineTool({
  id: "bmi-calculator",
  category: "utilities",
  icon: "heartPulse",
  slug: {
    tr: "vucut-kitle-indeksi",
    en: "bmi-calculator"
  },
  name: {
    tr: "Vücut kitle indeksi (BMI)",
    en: "BMI calculator"
  },
  summary: {
    tr: "Boy ve kilodan BMI'ı ve sağlıklı kilo aralığını hesapla",
    en: "Body mass index and healthy weight range from height and weight"
  },
  keywords: {
    tr: [
      "bmi",
      "vücut kitle indeksi",
      "ideal kilo"
    ],
    en: [
      "bmi calculator",
      "body mass index",
      "healthy weight"
    ]
  },
  howItWorks: {
    tr: "BMI = kilo / boy² (metre). Dünya Sağlık Örgütü sınıflarına göre zayıf, normal, fazla kilolu ya da obez olarak sınıflandırılır ve boyuna göre normal kilo aralığı gösterilir. Sporcular ve yaşlılar için yanıltıcı olabilir.",
    en: "BMI = weight / height² (metres), classed by WHO ranges as underweight, normal, overweight or obese, with the healthy weight range for your height. It can mislead for athletes and older people."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
