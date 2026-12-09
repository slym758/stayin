import { defineTool } from "@/core/define";

export default defineTool({
  id: "crop-image",
  category: "image",
  icon: "crop",
  slug: {
    tr: "resim-kirp",
    en: "crop-image"
  },
  name: {
    tr: "Resim kırp",
    en: "Crop image"
  },
  summary: {
    tr: "Kutuyu sürükleyerek resmi istediğin yerden ve oranda kırp",
    en: "Drag a box to crop an image anywhere, at any ratio"
  },
  keywords: {
    tr: [
      "resim kırp",
      "fotoğraf kırpma",
      "resmi kes",
      "kırpma aracı",
      "kare kırp"
    ],
    en: [
      "crop image",
      "crop photo",
      "image cropper",
      "cut image",
      "crop online"
    ]
  },
  howItWorks: {
    tr: "Resmin üzerindeki kutuyu sürükleyerek taşı, köşelerinden tutarak boyutunu değiştir. Serbest kırpabilir ya da 1:1, 4:5, 16:9 gibi bir oran seçip kutuyu o orana kilitleyebilirsin. Kırpılan alanın piksel ölçüsü anında görünür, sonuç her bırakışta yeniden hesaplanır. Birden çok resim seçersen kutu ilk resimde ayarlanır ve aynı oranlarla hepsine uygulanır. Klavyeyle de çalışır: ok tuşları taşır, Shift + ok boyutlandırır.",
    en: "Drag the box over the image to move it, and pull its corners to resize. Crop freely, or pick a ratio such as 1:1, 4:5 or 16:9 and the box locks to it. The pixel size of the area shows live, and the result is recomputed every time you let go. If you choose several images, set the box on the first and it is applied to all at the same proportions. Works from the keyboard too: arrows move, Shift + arrows resize."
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
