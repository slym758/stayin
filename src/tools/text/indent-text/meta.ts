import { defineTool } from "@/core/define";

export default defineTool({
  id: "indent-text",
  category: "text",
  icon: "txIndent",
  slug: {
    tr: "girinti-ekle-kaldir",
    en: "indent-text"
  },
  name: {
    tr: "Girinti ekle / kaldır",
    en: "Indent / outdent text"
  },
  summary: {
    tr: "Satırlara boşluk ya da sekme girintisi ekle veya sil",
    en: "Add or remove spaces or tabs at the start of lines"
  },
  keywords: {
    tr: [
      "girinti ekle",
      "girinti kaldır",
      "kod girintisi"
    ],
    en: [
      "indent text",
      "outdent",
      "dedent code"
    ]
  },
  howItWorks: {
    tr: "Seçtiğin boşluk sayısı ya da sekmeyle her dolu satıra girinti eklenir veya bir seviye kaldırılır. \"Ortak girintiyi kaldır\" tüm satırlarda paylaşılan baştaki boşluğu siler; kopyalanan kod parçalarını düzeltmek için.",
    en: "Adds or removes one level of indent (your choice of spaces or a tab) on every non-empty line. \"Remove common indent\" strips the leading whitespace all lines share, handy for pasted code."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv",
      "text/markdown",
      "text/html"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
