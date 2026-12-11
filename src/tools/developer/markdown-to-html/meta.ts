import { defineTool } from "@/core/define";

export default defineTool({
  id: "markdown-to-html",
  category: "developer",
  icon: "dvMd",
  slug: {
    tr: "markdown-html-cevir",
    en: "markdown-to-html"
  },
  name: {
    tr: "Markdown → HTML",
    en: "Markdown to HTML"
  },
  summary: {
    tr: "Markdown metnini temiz HTML'e çevir",
    en: "Convert Markdown into clean HTML"
  },
  keywords: {
    tr: [
      "markdown html",
      "md to html",
      "markdown dönüştür"
    ],
    en: [
      "markdown to html",
      "md to html",
      "markdown converter"
    ]
  },
  howItWorks: {
    tr: "Markdown yapıştır; başlıklar, kalın/eğik, kod blokları, bağlantılar, görseller, listeler, yapılacaklar kutuları, alıntılar ve tablolar HTML'e çevrilir. Ham HTML ve javascript: bağlantıları güvenlik için kaçırılır. İstersen tam bir HTML sayfası olarak indir.",
    en: "Paste Markdown; headings, bold/italic, code blocks, links, images, lists, task boxes, quotes and tables become HTML. Raw HTML and javascript: links are escaped for safety. Optionally download it as a full HTML page."
  },
  io: {
    accepts: [
      "text/markdown",
      "text/plain"
    ],
    produces: [
      "text/html"
    ]
  },
  chainable: true
});
