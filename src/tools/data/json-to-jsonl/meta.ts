import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-to-jsonl",
  category: "data",
  icon: "dtToJsonl",
  slug: {
    tr: "json-jsonl-cevir",
    en: "json-to-jsonl"
  },
  name: {
    tr: "JSON dizisi → JSONL",
    en: "JSON array to JSONL"
  },
  summary: {
    tr: "Diziyi her satırda bir kayıt olacak şekilde yaz",
    en: "Write an array as one record per line"
  },
  keywords: {
    tr: [
      "json jsonl",
      "ndjson oluştur",
      "json satırlara böl"
    ],
    en: [
      "json to jsonl",
      "json to ndjson",
      "json lines converter"
    ]
  },
  howItWorks: {
    tr: "JSON dizisini yapıştır; her öge tek satırlık sıkıştırılmış JSON olarak yazılır. Toplu veri yükleme, BigQuery, Elasticsearch ve yapay zekâ eğitim verisi gibi JSONL bekleyen sistemler için.",
    en: "Paste a JSON array; each item is written as one compact line of JSON. For bulk loading and systems that expect JSONL, such as BigQuery, Elasticsearch and ML training data."
  },
  io: {
    accepts: [
      "application/json",
      "text/plain"
    ],
    produces: [
      "application/x-ndjson"
    ]
  },
  chainable: true
});
