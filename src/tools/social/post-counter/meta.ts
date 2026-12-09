import { defineTool } from "@/core/define";

export default defineTool({
  id: "post-counter",
  category: "social",
  icon: "at",
  slug: { tr: "gonderi-karakter-sayaci", en: "post-character-counter" },
  name: { tr: "Gönderi karakter sayacı", en: "Post character counter" },
  summary: { tr: "X, Instagram, LinkedIn, TikTok ve Google için karakter sınırlarını aynı anda gör", en: "See X, Instagram, LinkedIn, TikTok and Google limits at once" },
  keywords: { tr: ["tweet karakter", "x karakter sınırı", "instagram açıklama", "linkedin karakter", "meta description"], en: ["tweet length", "x character limit", "instagram caption length", "linkedin character limit", "meta description length"] },
  howItWorks: {
    tr: "Her platform kendi yöntemiyle sayılır: X'te bağlantılar 23, emojiler 2 karakter sayılır; diğerlerinde emoji ve birleşik karakterler tek sayılır. \"Devamını gör\"den önce görünen kısım da işaretlenir.",
    en: "Each platform is counted its own way: on X links count 23 and emoji 2; elsewhere emoji and combined characters count once. The part shown before \"see more\" is marked too.",
  },
  io: { accepts: ["text/plain"], produces: [] },
  chainable: false,
});
