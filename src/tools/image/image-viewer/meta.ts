import { defineTool } from "@/core/define";

export default defineTool({
  id: "image-viewer",
  category: "image",
  icon: "viewer",
  slug: {
    tr: "resim-goruntuleyici",
    en: "image-viewer"
  },
  name: {
    tr: "Resim görüntüleyici",
    en: "Image viewer"
  },
  summary: {
    tr: "Resimleri yakınlaştırıp gezerek incele, aralarında hızla geç",
    en: "Inspect images with zoom and pan and flip through them fast"
  },
  keywords: {
    tr: [
      "resim görüntüleyici",
      "fotoğraf aç",
      "resmi yakınlaştır",
      "resim önizleme"
    ],
    en: [
      "image viewer",
      "open image online",
      "zoom image",
      "photo viewer"
    ]
  },
  howItWorks: {
    tr: "Bir ya da birçok resmi bırak; tekerlekle yakınlaştır, sürükleyerek gez, oklarla resimler arasında geç. Gerçek boyut (%100) ve sığdır düğmeleri, yüksek yakınlaştırmada piksel piksel görünüm ve saydamlığı görmek için dama, açık ya da koyu arka plan var. SVG ve ICO dosyalarını da açar. Hiçbir şey yüklenmez; yanında program kurulu olmayan bir bilgisayarda bile resimleri hızlıca incelemeni sağlar.",
    en: "Drop one or many images; wheel to zoom, drag to pan, arrow keys to switch. There are actual size (100%) and fit buttons, a pixel-exact view at high zoom, and checker, light or dark backgrounds to judge transparency. Opens SVG and ICO too. Nothing is uploaded, so you can inspect images quickly even on a computer with no apps installed."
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
      "image/x-icon"
    ],
    produces: [],
    multiple: true
  },
  chainable: false
});
