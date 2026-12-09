import { defineTool } from "@/core/define";

export default defineTool({
  id: "uuid-generator",
  category: "developer",
  icon: "fingerprint",
  slug: { tr: "uuid-uret", en: "uuid-generator" },
  name: { tr: "UUID üretici", en: "UUID generator" },
  summary: { tr: "Rastgele (v4) ya da zamana göre sıralı (v7) UUID üret", en: "Generate random (v4) or time-ordered (v7) UUIDs" },
  keywords: { tr: ["guid", "benzersiz kimlik", "uuid v4", "uuid v7"], en: ["guid", "unique id", "uuid v4", "uuid v7", "random id"] },
  howItWorks: {
    tr: "Kimlikler tarayıcının kriptografik rastgele sayı üreticisiyle oluşturulur. v7, başında zaman damgası taşıdığı için veritabanında sıralı eklenir.",
    en: "IDs come from the browser's cryptographic random generator. v7 starts with a timestamp, so new rows land in order in a database index.",
  },
  io: { accepts: [], produces: ["text/plain"] },
  chainable: false,
});
