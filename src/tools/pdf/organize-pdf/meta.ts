import { defineTool } from "@/core/define";

export default defineTool({
  id: "organize-pdf",
  category: "pdf",
  icon: "grid",
  slug: { tr: "pdf-sayfalarini-duzenle", en: "organize-pdf" },
  name: { tr: "PDF sayfalarını düzenle", en: "Organize PDF pages" },
  summary: { tr: "Sayfaları görerek sürükle, sırala, döndür ya da sil", en: "See every page, then drag to reorder, rotate or delete" },
  keywords: { tr: ["pdf sayfa sırası", "pdf sayfa sil", "sayfa taşı", "pdf düzenle", "sayfa yerini değiştir"], en: ["reorder pdf", "delete pdf pages", "rearrange pages", "move pages", "pdf organizer"] },
  howItWorks: {
    tr: "Her sayfanın küçük resmi tarayıcında çizilir. Sürükleyerek ya da oklarla sırala, döndür ve istemediklerini sil. Kaydedince sayfalar yeniden basılmadan kopyalanır; metin seçilebilir kalır.",
    en: "A small picture of every page is drawn in your browser. Drag or use the arrows to reorder, rotate and remove pages. When you save, pages are copied without re-rendering, so text stays selectable.",
  },
  io: { accepts: ["application/pdf"], produces: ["application/pdf"] },
  chainable: true,
  featured: true,
});
