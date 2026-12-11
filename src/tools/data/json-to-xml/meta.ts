import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-to-xml",
  category: "data",
  icon: "dtJsonXml",
  slug: {
    tr: "json-xml-cevir",
    en: "json-to-xml"
  },
  name: {
    tr: "JSON → XML",
    en: "JSON to XML"
  },
  summary: {
    tr: "JSON verisini girintili XML'e dönüştür",
    en: "Convert JSON data into indented XML"
  },
  keywords: {
    tr: [
      "json xml dönüştür",
      "json to xml",
      "xml oluştur"
    ],
    en: [
      "json to xml",
      "convert json to xml",
      "json xml converter"
    ]
  },
  howItWorks: {
    tr: "JSON'u yapıştır; nesneler iç içe ögelere, diziler tekrarlanan ögelere dönüşür. Kök ve dizi ögesi adlarını sen belirlersin; geçersiz XML adları düzeltilir, özel karakterler kaçırılır.",
    en: "Paste JSON; objects become nested elements and arrays repeated elements. You choose the root and array item names; invalid XML names are fixed and special characters escaped."
  },
  io: {
    accepts: [
      "application/json",
      "text/plain"
    ],
    produces: [
      "application/xml"
    ]
  },
  chainable: true
});
