import { defineTool } from "@/core/define";

export default defineTool({
  id: "regex-splitter",
  category: "developer",
  icon: "split",
  slug: {
    tr: "regex-ile-bol",
    en: "regex-splitter"
  },
  name: {
    tr: "Regex ile böl",
    en: "Regex splitter"
  },
  summary: {
    tr: "Metni düzenli ifadeye göre parçalara ayır",
    en: "Split text on a regular expression"
  },
  keywords: {
    tr: [
      "regex böl",
      "metni böl",
      "split"
    ],
    en: [
      "regex split",
      "split text",
      "split by pattern"
    ]
  },
  howItWorks: {
    tr: "Metin, yazdığın düzenli ifadenin eşleştiği her yerden bölünür ve her parça ayrı satıra yazılır; parçaları kırpıp boşları atabilirsin. Virgül, noktalı virgül ve boşluklarla karışık ayrılmış listeleri düzeltmek için.",
    en: "Text is split wherever your pattern matches and each piece goes on its own line; pieces can be trimmed and empty ones dropped. For tidying lists separated by a mix of commas, semicolons and spaces."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
