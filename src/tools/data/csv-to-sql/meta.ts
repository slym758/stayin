import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-to-sql",
  category: "data",
  icon: "database",
  slug: {
    tr: "csvden-sql",
    en: "csv-to-sql"
  },
  name: {
    tr: "CSV'den SQL INSERT'e",
    en: "CSV to SQL INSERT"
  },
  summary: {
    tr: "CSV'den CREATE TABLE ve INSERT komutları üret",
    en: "INSERT statements (and CREATE TABLE) from CSV"
  },
  keywords: {
    tr: [
      "csv sql",
      "csv insert",
      "csv veritabanı"
    ],
    en: [
      "csv to sql",
      "csv to insert",
      "import csv to database"
    ]
  },
  howItWorks: {
    tr: "İlk satır sütun adları olur; sütun türleri (tamsayı, ondalık, mantıksal, tarih, metin) verilerden tahmin edilir ve isteğe bağlı CREATE TABLE eklenir. PostgreSQL, MySQL, SQLite ve SQL Server'a uygun tırnaklama ile toplu INSERT'ler yazılır; boş hücreler NULL olur.",
    en: "The first row gives column names; column types (integer, decimal, boolean, date, text) are guessed from the data and an optional CREATE TABLE added. Batched INSERTs are written with quoting for PostgreSQL, MySQL, SQLite or SQL Server; empty cells become NULL."
  },
  io: {
    accepts: [
      "text/csv",
      "text/plain"
    ],
    produces: [
      "application/sql"
    ]
  },
  chainable: true
});
