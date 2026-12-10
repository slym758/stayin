import { defineTool } from "@/core/define";

export default defineTool({
  id: "timer",
  category: "utilities",
  icon: "alarm",
  slug: {
    tr: "geri-sayim-sayaci",
    en: "countdown-timer"
  },
  name: {
    tr: "Geri sayım sayacı",
    en: "Countdown timer"
  },
  summary: {
    tr: "Sesli uyarılı ve bildirimli geri sayım zamanlayıcısı",
    en: "Countdown timer with a sound alert and notifications"
  },
  keywords: {
    tr: [
      "geri sayım",
      "zamanlayıcı",
      "online sayaç"
    ],
    en: [
      "countdown timer",
      "online timer",
      "set a timer"
    ]
  },
  howItWorks: {
    tr: "Saat, dakika ve saniye gir ya da hazır sürelerden birini seç. Süre bitince sesli uyarı çalınır; izin verirsen sekme arka plandayken de bildirim gelir. Kalan süre sekme başlığında görünür, duraklatıp devam ettirebilirsin.",
    en: "Enter hours, minutes and seconds or pick a preset. A sound plays when time is up, and with permission you get a notification even when the tab is in the background. The remaining time shows in the tab title; pause and resume anytime."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});
