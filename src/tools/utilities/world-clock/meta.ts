import { defineTool } from "@/core/define";

export default defineTool({
  id: "world-clock",
  category: "utilities",
  icon: "clock",
  slug: {
    tr: "dunya-saati",
    en: "world-clock"
  },
  name: {
    tr: "Dünya saati",
    en: "World clock"
  },
  summary: {
    tr: "Dünya şehirlerinde şu anki saat, analog kadranlarla",
    en: "Current time in world cities, with analog faces"
  },
  keywords: {
    tr: [
      "dünya saati",
      "şu an saat kaç",
      "ülkelerin saatleri"
    ],
    en: [
      "world clock",
      "current time in",
      "time around the world"
    ]
  },
  howItWorks: {
    tr: "Seçtiğin şehirlerin saati analog ve dijital olarak canlı gösterilir; yanlarında tarih, UTC farkı ve senin saatine göre fark yazar. Listeye yüzlerce saat diliminden istediğini ekleyip çıkarabilirsin.",
    en: "Live analog and digital clocks for the cities you choose, each with the date, UTC offset and difference from your own time. Add or remove any of hundreds of time zones."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
