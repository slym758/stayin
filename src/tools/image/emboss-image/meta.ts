import { defineTool } from "@/core/define";

export default defineTool({
  id: "emboss-image",
  category: "image",
  icon: "mountain",
  slug: {
    tr: "kabartma-efekti",
    en: "emboss-effect"
  },
  name: {
    tr: "Kabartma efekti",
    en: "Emboss effect"
  },
  summary: {
    tr: "Resmi metale ya da taşa basılmış gibi kabart",
    en: "Make an image look pressed into metal or stone"
  },
  keywords: {
    tr: [
      "kabartma",
      "emboss",
      "rölyef",
      "metal efekti"
    ],
    en: [
      "emboss",
      "relief",
      "embossed effect",
      "metal stamp"
    ]
  },
  howItWorks: {
    tr: "Her pikselin sol üst ve sağ alt komşuları arasındaki parlaklık farkı ölçülür ve orta gri bir zemine eklenir. Bu fark, ışık sol üstten geliyormuş gibi bir derinlik algısı yaratır. Derinlik kaydırıcısı kabartmanın ne kadar keskin olacağını belirler.",
    en: "The brightness difference between each pixel's top-left and bottom-right neighbours is added to a mid-grey base, which reads as depth lit from the top left. The depth slider sets how pronounced the relief is."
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
