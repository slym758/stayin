import { defineTool } from "@/core/define";

export default defineTool({
  id: "photo-to-sketch",
  category: "image",
  icon: "pencil",
  slug: {
    tr: "fotografi-karakaleme-cevir",
    en: "photo-to-pencil-sketch"
  },
  name: {
    tr: "Fotoğrafı karakaleme çevir",
    en: "Photo to pencil sketch"
  },
  summary: {
    tr: "Fotoğrafı elle çizilmiş bir kurşun kalem çizimine dönüştür",
    en: "Turn a photo into a hand-drawn pencil sketch"
  },
  keywords: {
    tr: [
      "karakalem",
      "kurşun kalem çizim",
      "fotoğraftan çizim",
      "eskiz efekti"
    ],
    en: [
      "pencil sketch",
      "photo to drawing",
      "sketch effect",
      "drawing filter"
    ]
  },
  howItWorks: {
    tr: "Ressamların da bildiği bir hile: gri fotoğraf, kendi bulanık negatifiyle 'renk soldurma' yöntemiyle birleştirilir. Düz alanlar beyaza döner, yalnızca kontrastın değiştiği yerlerde kalem izleri kalır. Yumuşaklık çizgi kalınlığını, koyuluk da kalemin ne kadar bastırıldığını ayarlar.",
    en: "An old darkroom trick: the grey photo is colour-dodged with its own blurred negative. Flat areas turn white and only places where contrast changes keep pencil strokes. Softness sets the stroke width; darkness sets how hard the pencil presses."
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
  worker: true,
  featured: true
});
