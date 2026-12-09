import { defineTool } from "@/core/define";

export default defineTool({
  id: "rotate-pdf",
  category: "pdf",
  icon: "rotate",
  slug: { tr: "pdf-dondur", en: "rotate-pdf" },
  name: { tr: "PDF döndür", en: "Rotate PDF" },
  summary: { tr: "PDF'in tüm sayfalarını ya da seçtiklerini döndür", en: "Rotate all pages of a PDF or just the ones you pick" },
  keywords: { tr: ["pdf çevir", "yan pdf", "sayfa döndür", "ters pdf"], en: ["turn pdf", "pdf sideways", "rotate pages", "flip pdf"] },
  howItWorks: {
    tr: "Sayfaların döndürme bilgisi güncellenir; içerik yeniden işlenmez, metin seçilebilir kalır ve kalite değişmez.",
    en: "Only each page's rotation setting is changed, so the content is not re-rendered, text stays selectable and quality is unchanged.",
  },
  io: { accepts: ["application/pdf"], produces: ["application/pdf"], multiple: true },
  chainable: true,
});
