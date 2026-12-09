import { defineTool } from "@/core/define";

export default defineTool({
  id: "split-pdf",
  category: "pdf",
  icon: "scissors",
  slug: { tr: "pdf-bol", en: "split-pdf" },
  name: { tr: "PDF böl ve sayfa çıkar", en: "Split PDF" },
  summary: { tr: "PDF'i sayfalara ayır ya da istediğin sayfaları ayrı dosya yap", en: "Split a PDF into pages or pull out the pages you need" },
  keywords: { tr: ["pdf ayır", "sayfa çıkar", "pdf sayfa sil", "pdf parçala"], en: ["extract pages", "pdf splitter", "separate pdf", "pdf pages"] },
  howItWorks: {
    tr: "Yazdığın her aralık (ör. 1-3, 5) ayrı bir PDF olur. Alanı boş bırakırsan her sayfa ayrı dosyaya ayrılır. Sayfalar kopyalanır, yeniden basılmaz; kalite değişmez.",
    en: "Each range you type (e.g. 1-3, 5) becomes its own PDF. Leave the field empty to split every page into its own file. Pages are copied, not re-rendered, so quality is unchanged.",
  },
  io: { accepts: ["application/pdf"], produces: ["application/pdf"] },
  chainable: true,
});
