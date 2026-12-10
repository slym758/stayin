import { defineTool } from "@/core/define";

export default defineTool({
  id: "html-formatter",
  category: "developer",
  icon: "alignJ",
  slug: {
    tr: "html-duzenle",
    en: "html-formatter"
  },
  name: {
    tr: "HTML biçimlendirici",
    en: "HTML formatter"
  },
  summary: {
    tr: "Tek satırlık HTML'i girintili, okunur hale getir",
    en: "Indent HTML so it's easy to read"
  },
  keywords: {
    tr: [
      "html düzenle",
      "html güzelleştir",
      "html girinti"
    ],
    en: [
      "html formatter",
      "beautify html",
      "html pretty print"
    ]
  },
  howItWorks: {
    tr: "Her öğe kendi satırına alınır ve iç içe geçme derinliğine göre girintilenir; kısa öğeler (<p>Kısa</p>) tek satırda bırakılır, boş öğeler (<br>, <img>) girintiyi artırmaz. Script ve style içerikleri korunur.",
    en: "Each element goes on its own line, indented by nesting depth; short elements (<p>Short</p>) stay on one line and void elements (<br>, <img>) don't add depth. Script and style contents are kept."
  },
  io: {
    accepts: [
      "text/html",
      "text/plain"
    ],
    produces: [
      "text/html"
    ]
  },
  chainable: true
});
