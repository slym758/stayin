import { defineTool } from "@/core/define";

export default defineTool({
  id: "watermark-pdf",
  category: "pdf",
  icon: "stamp",
  slug: { tr: "pdf-filigran-ekle", en: "watermark-pdf" },
  name: { tr: "PDF'e filigran ekle", en: "Add watermark to PDF" },
  summary: { tr: "Sayfalara \"GİZLİ\", \"TASLAK\" ya da kendi yazını yarı saydam ekle", en: "Stamp \"CONFIDENTIAL\", \"DRAFT\" or your own text across pages" },
  keywords: { tr: ["filigran", "gizli damgası", "taslak yazısı", "pdf damga", "kimlik fotokopisi filigran"], en: ["watermark", "confidential stamp", "draft stamp", "pdf stamp", "id copy watermark"] },
  howItWorks: {
    tr: "Yazı her sayfanın üstüne gerçek metin olarak, seçtiğin saydamlık ve açıyla eklenir. Kimlik fotokopisi paylaşırken \"Yalnızca X başvurusu içindir\" yazmak, belgenin başka yerde kullanılmasını zorlaştırır.",
    en: "The text is added on top of every page as real text, with the opacity and angle you choose. Writing \"Only for the X application\" on an ID copy makes it harder to reuse elsewhere.",
  },
  io: { accepts: ["application/pdf"], produces: ["application/pdf"], multiple: true },
  chainable: true,
  worker: true,
});
