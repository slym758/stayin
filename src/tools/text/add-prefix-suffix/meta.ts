import { defineTool } from "@/core/define";

export default defineTool({
  id: "add-prefix-suffix",
  category: "text",
  icon: "txPrefix",
  slug: {
    tr: "satira-onek-sonek-ekle",
    en: "add-prefix-suffix-to-lines"
  },
  name: {
    tr: "Satırlara önek/sonek ekle",
    en: "Add prefix/suffix to lines"
  },
  summary: {
    tr: "Her satırın başına ve sonuna metin ya da numara ekle",
    en: "Add text or numbers to the start and end of every line"
  },
  keywords: {
    tr: [
      "satır başına ekle",
      "her satıra ekle",
      "liste numaralandır"
    ],
    en: [
      "add prefix to lines",
      "add suffix",
      "append to each line"
    ]
  },
  howItWorks: {
    tr: "Başa ve sona eklenecek metni yaz; her satıra uygulanır. {n} yazdığın yere satır numarası gelir; böylece \"{n}. \" ile numaralı liste ya da \"'\" ve \"',\" ile SQL listesi kurabilirsin. Boş satırlar istenirse atlanır.",
    en: "Type the text to add at the start and end; it is applied to every line. {n} becomes the line number, so \"{n}. \" makes a numbered list and \"'\" with \"',\" a SQL list. Empty lines can be skipped."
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
