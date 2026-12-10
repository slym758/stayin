import { defineTool } from "@/core/define";

export default defineTool({
  id: "extract-audio",
  category: "media",
  icon: "meExtract",
  slug: {
    tr: "videodan-ses-cikar",
    en: "extract-audio-from-video"
  },
  name: {
    tr: "Videodan sesi çıkar",
    en: "Extract audio from video"
  },
  summary: {
    tr: "MP4 ya da WebM videonun sesini WAV olarak al",
    en: "Save the sound of an MP4 or WebM video as WAV"
  },
  keywords: {
    tr: [
      "videodan müzik al",
      "mp4 ses ayır",
      "video ses kaydet"
    ],
    en: [
      "extract audio",
      "video to audio",
      "mp4 to wav"
    ]
  },
  howItWorks: {
    tr: "Videoyu bırak; ses izi tarayıcının ses motoruyla çözülür ve kayıpsız WAV olarak kaydedilir. Video hiçbir yere yüklenmez. Tarayıcının açabildiği biçimler desteklenir (genelde MP4, WebM, MOV).",
    en: "Drop a video and its sound track is decoded by the browser and saved as lossless WAV. Nothing is uploaded. Formats your browser can open are supported (usually MP4, WebM, MOV)."
  },
  io: {
    accepts: [
      "video/*"
    ],
    produces: [
      "audio/wav"
    ],
    multiple: true
  },
  chainable: true
});
