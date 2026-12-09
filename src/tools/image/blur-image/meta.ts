import { defineTool } from "@/core/define";

export default defineTool({
  id: "blur-image",
  category: "image",
  icon: "droplets",
  slug: {
    tr: "resmi-bulaniklastir",
    en: "blur-image"
  },
  name: {
    tr: "Resmi bulanıklaştır",
    en: "Blur image"
  },
  summary: {
    tr: "Bütün resmi yumuşakça bulanıklaştır, arka planlar için ideal",
    en: "Soften the whole image, great for backgrounds"
  },
  keywords: {
    tr: [
      "bulanıklaştır",
      "blur",
      "flu",
      "arka plan bulanık"
    ],
    en: [
      "blur image",
      "gaussian blur",
      "soft focus",
      "background blur"
    ]
  },
  howItWorks: {
    tr: "Gauss bulanıklığına çok yakın sonuç veren üç geçişli kutu bulanıklığı kullanılır; büyük yarıçaplarda bile hızlıdır. Sunum ve web sitesi arka planları, üzerine yazı yazılacak görseller ya da ekran görüntüsündeki ayrıntıları yumuşatmak için kullanabilirsin.",
    en: "A three-pass box blur that closely matches a Gaussian blur and stays fast even at large radii. Use it for slide and website backgrounds, images that will carry text, or to soften details in a screenshot."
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
