import { defineTool } from "@/core/define";

export default defineTool({
  id: "pace-calculator",
  category: "utilities",
  icon: "footprints",
  slug: {
    tr: "kosu-temposu-hesapla",
    en: "pace-calculator"
  },
  name: {
    tr: "Koşu temposu hesaplayıcı",
    en: "Running pace calculator"
  },
  summary: {
    tr: "Mesafe ve süreden tempo, tempodan bitiş süresi",
    en: "Pace from distance and time, or finish time from pace"
  },
  keywords: {
    tr: [
      "koşu temposu",
      "pace hesaplama",
      "maraton süresi"
    ],
    en: [
      "pace calculator",
      "running pace",
      "marathon time"
    ]
  },
  howItWorks: {
    tr: "Mesafe ve süreyi girersen km başına tempo ve hız, tempoyu girersen bitiş süresi hesaplanır. Aynı tempoyla 5K, 10K, yarı maraton ve maraton süreleri ile mil temposu da gösterilir.",
    en: "Enter distance and time to get pace per km and speed, or a pace to get the finish time. Times for 5K, 10K, half and full marathon at that pace, and pace per mile, are shown too."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
