import { defineTool } from "@/core/define";

export default defineTool({
  id: "sleep-calculator",
  category: "utilities",
  icon: "hSleep",
  slug: {
    tr: "uyku-hesaplayici",
    en: "sleep-calculator"
  },
  name: {
    tr: "Uyku döngüsü hesaplayıcı",
    en: "Sleep cycle calculator"
  },
  summary: {
    tr: "90 dakikalık döngülere göre yatış ya da kalkış saati",
    en: "Bed or wake-up time by 90-minute cycles"
  },
  keywords: {
    tr: [
      "kaçta yatmalıyım",
      "uyku döngüsü",
      "uyanma saati"
    ],
    en: [
      "sleep calculator",
      "what time should i go to bed",
      "sleep cycles"
    ]
  },
  howItWorks: {
    tr: "Kalkman gereken saati gir, ne zaman yatman gerektiğini gör; ya da yatış saatinden en uygun kalkış saatini bul. Hesap 90 dakikalık uyku döngülerine ve uykuya dalma süresine dayanır; 3 ile 6 döngü arası seçenekler listelenir.",
    en: "Enter when you need to wake up to see when to go to bed, or find the best wake-up time from a bedtime. It uses 90-minute sleep cycles plus time to fall asleep, listing 3 to 6 cycles."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
