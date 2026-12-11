import { defineTool } from "@/core/define";

export default defineTool({
  id: "design-canvas",
  category: "image",
  icon: "layers",
  slug: {
    tr: "tasarim-tuvali",
    en: "design-canvas",
  },
  name: {
    tr: "Tasarım tuvali",
    en: "Design canvas",
  },
  summary: {
    tr: "Resim, yazı, şekil ve çizimleri katmanlarla birleştir; taşı, döndür, dışa aktar",
    en: "Combine images, text, shapes and drawings in layers; move, rotate, export",
  },
  keywords: {
    tr: [
      "tasarım tuvali",
      "katmanlı resim düzenleyici",
      "online tasarım",
      "resim üstüne yazı ve şekil",
      "kolaj yap",
      "afiş tasarla",
      "sosyal medya görseli tasarla",
    ],
    en: [
      "design canvas",
      "layered image editor",
      "online design tool",
      "add shapes and text to photo",
      "make a collage",
      "poster maker",
      "social media graphic maker",
    ],
  },
  howItWorks: {
    tr: "Boş bir tuvalle başla ya da bir resim aç; üstüne başka resimler, yazılar, dikdörtgen, elips, çizgi, ok ve serbest çizimler ekle. Her katmanı sürükleyerek taşı, köşelerinden boyutlandır, üstteki tutamaçla döndür; akıllı kılavuzlar katmanları tuvalin ve birbirlerinin kenarlarına hizalar. Resimlere parlaklık, kontrast, doygunluk ve bulanıklık gibi filtreler, her katmana opaklık, karışım modu ve gölge verilebilir. Tekerlek ya da iki parmakla yakınlaştır, boşlukla birlikte sürükleyerek tuvalde gez; Ctrl + Z ile her adımı geri al. Bitince PNG, JPG ya da WebP olarak, istersen iki kat çözünürlükte indir. Her şey tarayıcında çizilir, hiçbir dosya yüklenmez.",
    en: "Start with a blank canvas or open an image, then add more images, text, rectangles, ellipses, lines, arrows and freehand drawings on top. Drag any layer to move it, resize it from its corners and rotate it with the handle above; smart guides line layers up with the canvas and with each other. Images take filters such as brightness, contrast, saturation and blur, and every layer has opacity, blend mode and shadow. Zoom with the wheel or two fingers, hold Space and drag to move around, and undo any step with Ctrl + Z. When you are done, download a PNG, JPG or WebP, at double resolution if you like. Everything is drawn in your browser; no file is uploaded.",
  },
  io: {
    accepts: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/bmp",
      "image/avif",
      "image/svg+xml",
    ],
    produces: [],
    multiple: true,
  },
  chainable: false,
  featured: true,
});
