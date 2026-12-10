import { defineTool } from "@/core/define";

export default defineTool({
  id: "pomodoro-timer",
  category: "utilities",
  icon: "apple",
  slug: {
    tr: "pomodoro-sayaci",
    en: "pomodoro-timer"
  },
  name: {
    tr: "Pomodoro sayacı",
    en: "Pomodoro timer"
  },
  summary: {
    tr: "25 dakika odak, 5 dakika mola: çalışma ve mola döngüsü",
    en: "25 minutes of focus, 5 minutes of rest, on repeat"
  },
  keywords: {
    tr: [
      "pomodoro",
      "odaklanma sayacı",
      "verimli çalışma"
    ],
    en: [
      "pomodoro timer",
      "focus timer",
      "study timer"
    ]
  },
  howItWorks: {
    tr: "Pomodoro tekniğinde 25 dakika odaklanıp 5 dakika mola verirsin; her dört pomodoroda bir 15 dakikalık uzun mola gelir. Süreleri ayarlardan değiştirebilir, sonraki aşamanın otomatik başlamasını seçebilirsin. Her aşama sonunda ses ve bildirim gelir.",
    en: "The Pomodoro technique alternates 25 minutes of focus with 5-minute breaks, with a 15-minute long break every four rounds. Change the lengths in settings and choose whether the next phase starts automatically. Each phase ends with a sound and a notification."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
