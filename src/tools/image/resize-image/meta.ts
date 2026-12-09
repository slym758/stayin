import { defineTool } from "@/core/define";

export default defineTool({
  id: "resize-image",
  category: "image",
  icon: "scaling",
  slug: { tr: "resim-boyutlandir", en: "resize-image" },
  name: { tr: "Resim boyutlandır", en: "Resize image" },
  summary: {
    tr: "Resmi en-boy oranını koruyarak istediğin ölçüye sığdır",
    en: "Fit an image to any size while keeping its aspect ratio",
  },
  keywords: {
    tr: ["boyut değiştir", "ölçek", "piksel", "küçült", "instagram", "1080"],
    en: ["scale", "dimensions", "pixels", "smaller", "instagram", "1080"],
  },
  howItWorks: {
    tr: "Resim seçtiğin kutunun içine, oranı bozulmadan sığdırılır. Küçük resimler büyütülmez, böylece bulanıklaşmaz. Her şey bu tarayıcıda yapılır.",
    en: "The image is fitted inside the box you choose without stretching it. Smaller images are never enlarged, so they don't go blurry. Everything happens in this browser.",
  },
  io: { accepts: ["image/jpeg", "image/png", "image/webp"], produces: ["image/*"], multiple: true },
  chainable: true,
  worker: true,
  featured: true,
});
