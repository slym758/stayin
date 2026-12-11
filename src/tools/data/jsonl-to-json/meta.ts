import { defineTool } from "@/core/define";

export default defineTool({
  id: "jsonl-to-json",
  category: "data",
  icon: "dtJsonl",
  slug: {
    tr: "jsonl-json-cevir",
    en: "jsonl-to-json"
  },
  name: {
    tr: "JSONL → JSON dizisi",
    en: "JSONL to JSON array"
  },
  summary: {
    tr: "Satır satır JSON'u tek bir diziye çevir",
    en: "Turn line-delimited JSON into one array"
  },
  keywords: {
    tr: [
      "jsonl json",
      "ndjson dönüştür",
      "satır json"
    ],
    en: [
      "jsonl to json",
      "ndjson to json",
      "json lines"
    ]
  },
  howItWorks: {
    tr: "Her satırında bir JSON kaydı olan JSONL/NDJSON metnini yapıştır; boş satırlar atlanır ve kayıtlar girintili tek bir JSON dizisinde toplanır. Hatalı satır varsa numarasıyla bildirilir. Log ve veri seti dosyaları için.",
    en: "Paste JSONL/NDJSON with one JSON record per line; blank lines are skipped and the records gathered into one indented JSON array. A bad line is reported by number. For logs and dataset files."
  },
  io: {
    accepts: [
      "application/x-ndjson",
      "text/plain"
    ],
    produces: [
      "application/json"
    ]
  },
  chainable: true
});
