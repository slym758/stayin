import { defineTool } from "@/core/define";

export default defineTool({
  id: "yaml-formatter",
  category: "developer",
  icon: "alignJ",
  slug: {
    tr: "yaml-duzenle",
    en: "yaml-formatter"
  },
  name: {
    tr: "YAML biçimlendirici ve doğrulayıcı",
    en: "YAML formatter and validator"
  },
  summary: {
    tr: "YAML'i doğrula, girintisini düzelt, istersen JSON'a çevir",
    en: "Validate and format YAML, or convert it to JSON"
  },
  keywords: {
    tr: [
      "yaml düzenle",
      "yaml doğrula",
      "yaml girinti"
    ],
    en: [
      "yaml formatter",
      "yaml validator",
      "yaml lint"
    ]
  },
  howItWorks: {
    tr: "YAML ayrıştırılır; hatalıysa satır ve sütunuyla bildirilir, değilse tutarlı girintiyle yeniden yazılır, satır içi [listeler] ve {nesneler} blok biçimine açılır. Anahtarları alfabetik sıralayabilir ya da çıktıyı JSON olarak alabilirsin. Not: yeniden yazarken yorumlar korunmaz.",
    en: "YAML is parsed; errors are reported with line and column, otherwise it is rewritten with consistent indentation and inline [lists] and {maps} expanded to block style. Sort keys or get JSON instead. Note: comments are not kept when rewriting."
  },
  io: {
    accepts: [
      "application/yaml",
      "text/yaml",
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
