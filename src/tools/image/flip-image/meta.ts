import { defineTool } from "@/core/define";

export default defineTool({
  id: "flip-image",
  category: "image",
  icon: "flip",
  slug: {
    tr: "resmi-aynala",
    en: "flip-image"
  },
  name: {
    tr: "Resmi aynala",
    en: "Flip image"
  },
  summary: {
    tr: "Resmi yatay ya da dikey olarak ayna görüntüsüne çevir",
    en: "Mirror an image horizontally or vertically"
  },
  keywords: {
    tr: [
      "aynala",
      "ayna görüntüsü",
      "selfie ters",
      "yatay çevir",
      "dikey çevir"
    ],
    en: [
      "flip image",
      "mirror image",
      "flip selfie",
      "flip horizontal",
      "flip vertical"
    ]
  },
  howItWorks: {
    tr: "Ön kamerayla çekilen selfie'lerde yazılar ters çıkar; yatay aynalama bunu düzeltir. Dikey aynalama resmi baş aşağı çevirir. Pikseller yeniden hesaplanmadan yalnızca yer değiştirir, kalite kaybı olmaz (JPG yeniden kaydedilirken %95 kalite kullanılır).",
    en: "Selfies from the front camera show text backwards; a horizontal flip fixes that. A vertical flip turns the image upside down. Pixels are only moved, not recomputed, so nothing is lost (JPGs are re-saved at 95% quality)."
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
