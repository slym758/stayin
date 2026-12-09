import { defineTool } from "@/core/define";

export default defineTool({
  id: "rotate-image",
  category: "image",
  icon: "rotate",
  slug: { tr: "resim-dondur", en: "rotate-image" },
  name: { tr: "Resim döndür ve çevir", en: "Rotate and flip image" },
  summary: { tr: "Resmi 90° döndür, yatay ya da dikey aynala", en: "Turn an image by 90° or mirror it horizontally or vertically" },
  keywords: { tr: ["döndür", "çevir", "ayna", "yan yatmış", "ters"], en: ["rotate", "flip", "mirror", "sideways", "upside down"] },
  howItWorks: {
    tr: "Resim bir tuvale döndürülerek ya da aynalanarak çizilir ve aynı biçimde kaydedilir. 90 derecelik dönüşlerde hiç piksel kaybolmaz.",
    en: "The image is drawn onto a canvas rotated or mirrored and saved in the same format. Quarter turns lose no pixels.",
  },
  io: { accepts: ["image/jpeg", "image/png", "image/webp"], produces: ["image/*"], multiple: true },
  chainable: true,
  worker: true,
});
