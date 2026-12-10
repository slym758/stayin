import { defineTool } from "@/core/define";

export default defineTool({
  id: "calorie-calculator",
  category: "utilities",
  icon: "apple",
  slug: {
    tr: "kalori-ihtiyaci-hesapla",
    en: "calorie-calculator"
  },
  name: {
    tr: "Günlük kalori ihtiyacı",
    en: "Calorie calculator"
  },
  summary: {
    tr: "Bazal metabolizma ve hedefe göre günlük kalori",
    en: "Basal metabolic rate and daily calories for your goal"
  },
  keywords: {
    tr: [
      "kalori ihtiyacı",
      "bazal metabolizma",
      "günlük kalori"
    ],
    en: [
      "calorie calculator",
      "tdee calculator",
      "bmr calculator"
    ]
  },
  howItWorks: {
    tr: "Mifflin-St Jeor formülüyle bazal metabolizma hızı bulunur ve hareket düzeyiyle çarpılarak kiloyu korumak için gereken günlük kalori hesaplanır. Haftada 0,25–0,5 kg vermek ya da almak için yaklaşık hedefler de verilir.",
    en: "The Mifflin-St Jeor equation gives your basal metabolic rate, multiplied by your activity level for the calories needed to maintain weight. Rough targets for losing or gaining 0.25–0.5 kg a week are included."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
