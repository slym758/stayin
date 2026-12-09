import { defineTool } from "@/core/define";

export default defineTool({
  id: "batch-compress",
  category: "image",
  icon: "minimize",
  slug: {
    tr: "toplu-resim-sikistir",
    en: "batch-compress-images"
  },
  name: {
    tr: "Toplu resim sıkıştır",
    en: "Batch compress images"
  },
  summary: {
    tr: "Bütün bir klasör resmi tek seferde küçült",
    en: "Shrink a whole folder of images at once"
  },
  keywords: {
    tr: [
      "toplu sıkıştır",
      "çoklu resim küçült",
      "klasör sıkıştır",
      "mb düşür toplu"
    ],
    en: [
      "batch compress",
      "bulk compress images",
      "compress many images",
      "reduce size bulk"
    ]
  },
  howItWorks: {
    tr: "Kaliteyi bir kez ayarla, bütün resimlere uygulansın. Her dosyanın önceki ve sonraki boyutu yan yana gösterilir; küçülmeyen bir dosya olursa uyarılırsın. Yükleme sınırı olan formlar, e-posta ekleri ve bulut alanından tasarruf için kullan.",
    en: "Set the quality once and it applies to every image. Each file's before and after size is shown side by side, and you are told if one didn't get smaller. Use it for upload limits, email attachments and saving cloud storage."
  },
  io: {
    accepts: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/bmp",
      "image/avif"
    ],
    produces: [
      "image/*"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});
