import { defineTool } from "@/core/define";

export default defineTool({
  id: "social-image-sizes",
  category: "social",
  icon: "soSizes",
  slug: {
    tr: "sosyal-medya-gorsel-boyutlari",
    en: "social-media-image-sizes"
  },
  name: {
    tr: "Sosyal medya görsel ölçüleri",
    en: "Social media image sizes"
  },
  summary: {
    tr: "Instagram, YouTube, X, LinkedIn ve diğerleri için piksel ölçüleri",
    en: "Pixel sizes for Instagram, YouTube, X, LinkedIn and more"
  },
  keywords: {
    tr: [
      "instagram boyutu",
      "youtube kapak boyutu",
      "hikaye boyutu"
    ],
    en: [
      "social media image sizes",
      "instagram post size",
      "youtube thumbnail size"
    ]
  },
  howItWorks: {
    tr: "Instagram, TikTok, YouTube, X, Facebook, LinkedIn, Pinterest, Threads, WhatsApp ve Open Graph için gönderi, hikâye, kapak ve profil görsellerinin önerilen piksel ölçüleri ile en-boy oranları tek tabloda. Arayıp filtrele, ölçüyü tek tıkla kopyala.",
    en: "Recommended pixel sizes and aspect ratios for posts, stories, covers and profile images on Instagram, TikTok, YouTube, X, Facebook, LinkedIn, Pinterest, Threads, WhatsApp and Open Graph in one table. Search to filter and copy a size in one click."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
