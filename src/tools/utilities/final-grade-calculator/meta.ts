import { defineTool } from "@/core/define";

export default defineTool({
  id: "final-grade-calculator",
  category: "utilities",
  icon: "eFinal",
  slug: {
    tr: "finalden-kac-almaliyim",
    en: "final-grade-calculator"
  },
  name: {
    tr: "Finalden kaç almalıyım?",
    en: "Final grade calculator"
  },
  summary: {
    tr: "Geçmek için finalde gereken notu bul",
    en: "Find the score you need on the final"
  },
  keywords: {
    tr: [
      "finalden kaç almam lazım",
      "vize final hesaplama",
      "geçme notu hesapla"
    ],
    en: [
      "final grade calculator",
      "what do i need on my final",
      "exam score needed"
    ]
  },
  howItWorks: {
    tr: "Şu anki ortalamanı (vize, ödev), finalin ağırlığını ve hedef notunu gir; finalden en az kaç alman gerektiği ve finalden 50, 70, 85 ya da 100 alırsan dönem notunun ne olacağı gösterilir.",
    en: "Enter your current grade, the final's weight and your target; see the minimum score you need on the final and what your overall grade becomes with 50, 70, 85 or 100."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
