import { defineTool } from "@/core/define";

export default defineTool({
  id: "social-image",
  category: "social",
  icon: "crop",
  slug: { tr: "sosyal-medya-gorsel-boyutu", en: "social-media-image-resizer" },
  name: { tr: "Sosyal medya görsel boyutu", en: "Social media image resizer" },
  summary: { tr: "Fotoğrafı Instagram, hikâye, X, LinkedIn ve YouTube ölçülerine kırpmadan ya da kırparak sığdır", en: "Fit a photo to Instagram, Stories, X, LinkedIn and YouTube sizes, cropped or padded" },
  keywords: { tr: ["instagram boyutu", "hikaye boyutu", "1080x1350", "kapak fotoğrafı", "youtube küçük resim", "kırpmadan paylaş"], en: ["instagram size", "story size", "1080x1350", "cover photo", "youtube thumbnail", "no crop"] },
  howItWorks: {
    tr: "Kırp seçeneği görseli ortadan keserek tüm alanı doldurur. Sığdır seçeneği hiçbir şeyi kesmez; boşluklar düz renkle ya da fotoğrafın bulanık hâliyle doldurulur. Çıktı platformun önerdiği tam piksel ölçüsündedir.",
    en: "Crop fills the whole frame by cutting from the centre. Fit cuts nothing and fills the gaps with a solid color or a blurred copy of the photo. The output is the exact pixel size each platform recommends.",
  },
  io: { accepts: ["image/jpeg", "image/png", "image/webp"], produces: ["image/jpeg", "image/png"], multiple: true },
  chainable: true,
  worker: true,
  featured: true,
});
