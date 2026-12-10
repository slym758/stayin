import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-to-typescript",
  category: "data",
  icon: "fileCode",
  slug: {
    tr: "json-typescript-cevir",
    en: "json-to-typescript"
  },
  name: {
    tr: "JSON'dan TypeScript tipleri",
    en: "JSON to TypeScript"
  },
  summary: {
    tr: "Örnek JSON'dan interface ve type tanımları üret",
    en: "Generate interfaces from a JSON sample"
  },
  keywords: {
    tr: [
      "json typescript",
      "interface oluştur",
      "ts tip"
    ],
    en: [
      "json to typescript",
      "json to interface",
      "generate types"
    ]
  },
  howItWorks: {
    tr: "Örnek verideki her nesne için bir interface (ya da type) üretilir; dizilerdeki nesneler birleştirilir, bazılarında olmayan alanlar isteğe bağlı (?) işaretlenir ve aynı şekle sahip nesneler tek tipte toplanır. API yanıtlarını tipli kullanmaya hızlı bir başlangıç.",
    en: "An interface (or type) is generated for each object in the sample; objects in arrays are merged, keys missing from some are marked optional (?) and identically shaped objects share one type. A quick start for typing API responses."
  },
  io: {
    accepts: [
      "application/json",
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
