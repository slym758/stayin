import { defineTool } from "@/core/define";

export default defineTool({
  id: "merge-pdf",
  category: "pdf",
  icon: "files",
  slug: { tr: "pdf-birlestir", en: "merge-pdf" },
  name: { tr: "PDF birleştir", en: "Merge PDF" },
  summary: { tr: "Birden fazla PDF'i tek dosyada topla", en: "Combine several PDFs into one file" },
  keywords: { tr: ["pdf birleştirme", "pdf ekle", "pdfleri tek dosya", "pdf combine"], en: ["combine pdf", "join pdf", "pdf merger", "append pdf"] },
  howItWorks: {
    tr: "PDF'lerin sayfaları sırayla tek bir yeni belgeye kopyalanır. Dosyalar seçtiğin sırayla birleştirilir; sırayı listedeki oklarla değiştirebilirsin.",
    en: "The pages of each PDF are copied in order into one new document. Files are joined in the order you choose; use the arrows in the list to reorder them.",
  },
  io: { accepts: ["application/pdf"], produces: ["application/pdf"], multiple: true },
  chainable: true,
  featured: true,
});
