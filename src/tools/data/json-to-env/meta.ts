import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-to-env",
  category: "data",
  icon: "dtJsonEnv",
  slug: {
    tr: "json-env-cevir",
    en: "json-to-env"
  },
  name: {
    tr: "JSON → .env",
    en: "JSON to .env"
  },
  summary: {
    tr: "JSON ayarlarını ortam değişkenlerine çevir",
    en: "Turn JSON settings into environment variables"
  },
  keywords: {
    tr: [
      "json env",
      "ortam değişkeni oluştur",
      "dotenv oluştur"
    ],
    en: [
      "json to env",
      "json to dotenv",
      "generate env file"
    ]
  },
  howItWorks: {
    tr: "JSON'u yapıştır; iç içe anahtarlar alt çizgiyle birleştirilir (db.host → DB_HOST), camelCase adlar ayrılır ve boşluk ya da özel karakter içeren değerler tırnaklanır. Docker ve CI ayarları için.",
    en: "Paste JSON; nested keys are joined with underscores (db.host → DB_HOST), camelCase names split and values with spaces or special characters quoted. For Docker and CI settings."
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
