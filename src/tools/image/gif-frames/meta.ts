import { defineTool } from "@/core/define";

export default defineTool({
  id: "gif-frames",
  category: "image",
  icon: "gifframes",
  slug: {
    tr: "gif-karelerini-ayir",
    en: "gif-frame-extractor"
  },
  name: {
    tr: "GIF karelerini ayır",
    en: "GIF frame extractor"
  },
  summary: {
    tr: "Hareketli GIF'in bütün karelerini ayrı resimler olarak kaydet",
    en: "Save every frame of an animated GIF as separate images"
  },
  keywords: {
    tr: [
      "gif kare ayır",
      "gif'i resimlere böl",
      "gif png",
      "gif kareleri"
    ],
    en: [
      "gif frames",
      "split gif",
      "gif to png frames",
      "extract gif frames"
    ]
  },
  howItWorks: {
    tr: "GIF çözülür ve her kare, önceki karelerle doğru şekilde birleştirilmiş tam bir resim olarak kaydedilir (yalnızca değişen parça değil). Bütün kareleri ya da her 2., 3., 5., 10. kareyi alabilir, PNG, JPG ya da WebP seçebilirsin. Kareler sıra numaralı adlarla gelir ve ZIP olarak indirilebilir.",
    en: "The GIF is decoded and each frame saved as a complete picture, correctly combined with earlier frames (not just the changed patch). Take every frame or every 2nd, 3rd, 5th or 10th, as PNG, JPG or WebP. Frames come with numbered names and download as a ZIP."
  },
  io: {
    accepts: [
      "image/gif"
    ],
    produces: [
      "image/png",
      "image/jpeg",
      "image/webp"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});
