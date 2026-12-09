import { defineTool } from "@/core/define";

export default defineTool({
  id: "batch-image-processor",
  category: "image",
  icon: "batch",
  slug: {
    tr: "toplu-resim-isleme",
    en: "batch-image-processor"
  },
  name: {
    tr: "Toplu resim işleme",
    en: "Batch image processor"
  },
  summary: {
    tr: "Onlarca resmi tek seferde boyutlandır, dönüştür, sıkıştır ve ZIP'le",
    en: "Resize, convert and compress dozens of images at once, then ZIP them"
  },
  keywords: {
    tr: [
      "toplu resim",
      "çoklu resim küçültme",
      "toplu dönüştür",
      "klasör resim işle"
    ],
    en: [
      "batch image",
      "bulk resize",
      "bulk convert",
      "process many images"
    ]
  },
  howItWorks: {
    tr: "Bir klasör dolusu resmi bırak; boyut, biçim ve kalite ayarlarını bir kez yap, hepsine aynı işlem uygulanır. İsterseniz dosya adlarına '-web' gibi bir ek koyabilirsin. İşlem arka planda resim resim ilerler ve sayfa donmaz; bitince 'Hepsini ZIP olarak indir' ile tek dosyada alırsın. Hiçbir resim sunucuya gitmez.",
    en: "Drop a folder's worth of images, set size, format and quality once, and the same treatment is applied to all of them. Optionally add a suffix like '-web' to the file names. Work runs in the background image by image without freezing the page, and 'Download all as ZIP' gives you a single file. No image ever goes to a server."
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
