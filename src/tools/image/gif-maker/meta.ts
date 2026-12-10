import { defineTool } from "@/core/define";

export default defineTool({
  id: "gif-maker",
  category: "image",
  icon: "gif",
  slug: {
    tr: "gif-yap",
    en: "gif-maker"
  },
  name: {
    tr: "Resimlerden GIF yap",
    en: "GIF maker"
  },
  summary: {
    tr: "Fotoğraflardan hareketli GIF oluştur: süre, boyut ve tekrar ayarlı",
    en: "Make an animated GIF from photos with timing, size and looping"
  },
  keywords: {
    tr: [
      "gif yap",
      "hareketli resim",
      "fotoğraflardan gif",
      "animasyon oluştur",
      "bumerang"
    ],
    en: [
      "gif maker",
      "animated gif",
      "images to gif",
      "make gif from photos",
      "boomerang gif"
    ]
  },
  howItWorks: {
    tr: "Resimleri bırak, listeden sıralarını ayarla; her biri bir kare olur. Kare süresi, en uzun kenar, tekrar (sonsuz ya da bir kez) ve renk sayısı ayarlanabilir; 'İleri-geri oynat' bumerang etkisi verir. Farklı boyutlu kareler ilk resmin oranındaki tuvale sığdırılır ya da kırpılarak doldurulur; saydam arka plan da desteklenir. GIF tamamen tarayıcında kodlanır.",
    en: "Drop images and order them in the list; each becomes a frame. Frame time, longest side, looping (forever or once) and colour count are adjustable; 'Play back and forth' gives a boomerang. Frames of other sizes are fitted or cropped to the first image's shape, and transparent backgrounds are supported. The GIF is encoded entirely in your browser."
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
      "image/gif"
    ],
    multiple: true
  },
  chainable: true,
  worker: true,
  featured: true
});
