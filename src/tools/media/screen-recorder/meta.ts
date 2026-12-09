import { defineTool } from "@/core/define";

export default defineTool({
  id: "screen-recorder",
  category: "media",
  icon: "screen",
  slug: { tr: "ekran-kaydi", en: "screen-recorder" },
  name: { tr: "Ekran kaydı", en: "Screen recorder" },
  summary: { tr: "Ekranını, bir pencereyi ya da sekmeyi sesle birlikte kaydet", en: "Record your screen, a window or a tab, with sound" },
  keywords: { tr: ["ekran kaydet", "ekran videosu", "kayıt al", "sekme kaydı", "mikrofon"], en: ["record screen", "screen capture", "screencast", "record tab", "microphone"] },
  howItWorks: {
    tr: "Tarayıcının kendi ekran paylaşma penceresi açılır; neyi kaydedeceğini sen seçersin. Kayıt yalnızca bu sekmede tutulur ve durdurduğunda video dosyası olarak indirilir. Filigran ve süre sınırı yok.",
    en: "The browser's own screen-sharing picker opens and you choose what to record. The recording stays in this tab and is saved as a video file when you stop. No watermark, no time limit.",
  },
  io: { accepts: [], produces: ["video/webm", "video/mp4"] },
  chainable: false,
});
