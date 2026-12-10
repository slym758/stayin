import { defineTool } from "@/core/define";

export default defineTool({
  id: "sql-formatter",
  category: "developer",
  icon: "database",
  slug: {
    tr: "sql-duzenle",
    en: "sql-formatter"
  },
  name: {
    tr: "SQL biçimlendirici",
    en: "SQL formatter"
  },
  summary: {
    tr: "Sorguları 15 veritabanı diline göre okunur biçime getir",
    en: "Format SQL readably for 15 database dialects"
  },
  keywords: {
    tr: [
      "sql düzenle",
      "sql güzelleştir",
      "sql formatla"
    ],
    en: [
      "sql formatter",
      "beautify sql",
      "format sql online"
    ]
  },
  howItWorks: {
    tr: "Sorgu, seçtiğin veritabanının (PostgreSQL, MySQL, SQL Server, Oracle, BigQuery, Snowflake…) söz dizimine göre ayrıştırılır; her bölüm (SELECT, FROM, WHERE, JOIN) yeni satıra alınır ve girintilenir. Anahtar kelimeleri büyük ya da küçük harfe çevirebilirsin. Sorgular cihazından çıkmaz; şirket verisi içeren sorgular için önemlidir.",
    en: "The query is parsed with your database's syntax (PostgreSQL, MySQL, SQL Server, Oracle, BigQuery, Snowflake…); each clause (SELECT, FROM, WHERE, JOIN) gets its own indented line. Keywords can be upper- or lowercased. Queries never leave your device, which matters when they contain company data."
  },
  io: {
    accepts: [
      "application/sql",
      "text/plain"
    ],
    produces: [
      "application/sql"
    ]
  },
  chainable: true,
  featured: true
});
