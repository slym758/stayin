import { defineTool } from "@/core/define";

export default defineTool({
  id: "audio-trimmer",
  category: "media",
  icon: "audio",
  slug: { tr: "ses-kirp", en: "trim-audio" },
  name: { tr: "Ses kırp ve WAV'a çevir", en: "Trim audio and convert to WAV" },
  summary: { tr: "MP3, M4A, OGG ya da WAV'ın istediğin kısmını kes, yumuşak geçiş ekle", en: "Cut the part you want from MP3, M4A, OGG or WAV and add fades" },
  keywords: { tr: ["ses kes", "mp3 kes", "zil sesi", "ses dönüştür", "wav"], en: ["cut audio", "cut mp3", "ringtone", "audio converter", "wav"] },
  howItWorks: {
    tr: "Ses dosyası tarayıcının ses motoruyla çözülür, seçtiğin aralık kayıpsız WAV olarak kaydedilir. Dalga formu üstünde başlangıcı ve bitişi görüp seçimi çalarak dinleyebilirsin.",
    en: "The audio is decoded by the browser's audio engine and the range you pick is saved as lossless WAV. You see the waveform and can play the selection before saving.",
  },
  io: { accepts: ["audio/*", "video/mp4", "video/webm"], produces: ["audio/wav"] },
  chainable: true,
});
