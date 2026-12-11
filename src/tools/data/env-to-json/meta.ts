import { defineTool } from "@/core/define";

export default defineTool({
  id: "env-to-json",
  category: "data",
  icon: "dtEnvJson",
  slug: {
    tr: "env-json-cevir",
    en: "env-to-json"
  },
  name: {
    tr: ".env → JSON",
    en: ".env to JSON"
  },
  summary: {
    tr: "Ortam değişkeni dosyasını JSON nesnesine çevir",
    en: "Turn an environment file into a JSON object"
  },
  keywords: {
    tr: [
      "env dosyası json",
      "ortam değişkenleri",
      "dotenv"
    ],
    en: [
      "env to json",
      "dotenv to json",
      "environment variables json"
    ]
  },
  howItWorks: {
    tr: ".env içeriğini yapıştır; yorumlar ve boş satırlar atlanır, export önekleri ve tırnaklar temizlenir, satır sonu yorumları ayıklanır. Sonuç düzenli girintili JSON nesnesidir. Değerler cihazından çıkmaz.",
    en: "Paste .env content; comments and blank lines are skipped, export prefixes and quotes removed and trailing comments stripped. The result is an indented JSON object. Values never leave your device."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "application/json"
    ]
  },
  chainable: true
});
