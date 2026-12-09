import { defineTool } from "@/core/define";

export default defineTool({
  id: "threshold-image",
  category: "image",
  icon: "highlighter",
  slug: {
    tr: "esik-siyah-beyaz",
    en: "black-and-white-threshold"
  },
  name: {
    tr: "Eşik: saf siyah-beyaz",
    en: "Black & white threshold"
  },
  summary: {
    tr: "Gri yok: her piksel ya siyah ya beyaz olur",
    en: "No greys: every pixel becomes pure black or white"
  },
  keywords: {
    tr: [
      "eşik",
      "iki renkli",
      "belge netleştir",
      "lazer kesim",
      "stencil"
    ],
    en: [
      "threshold",
      "bitmap",
      "1 bit",
      "stencil",
      "clean scan"
    ]
  },
  howItWorks: {
    tr: "Parlaklığı eşiğin üstündeki pikseller beyaz, altındakiler siyah olur. Telefonla çekilmiş bir belgeyi temizlemek, imzayı keskinleştirmek ya da lazer kesim ve şablon için çizim hazırlamak için idealdir. Eşiği kaydırarak ince çizgilerin kaybolmadığı noktayı bul.",
    en: "Pixels brighter than the cutoff become white, darker ones black. Ideal for cleaning up a document shot on a phone, crisping a signature, or preparing artwork for laser cutting and stencils. Slide the cutoff until thin lines stop disappearing."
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
