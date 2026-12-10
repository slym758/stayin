import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-to-sql",
  category: "data",
  icon: "database",
  slug: {
    tr: "jsondan-sql",
    en: "json-to-sql"
  },
  name: {
    tr: "JSON'dan SQL INSERT'e",
    en: "JSON to SQL INSERT"
  },
  summary: {
    tr: "Nesne dizisinden INSERT komutları üret",
    en: "INSERT statements from an array of JSON objects"
  },
  keywords: {
    tr: [
      "json sql",
      "json insert",
      "json veritabanı"
    ],
    en: [
      "json to sql",
      "json to insert",
      "json to database"
    ]
  },
  howItWorks: {
    tr: "Dizideki bütün nesnelerin anahtarları sütun olur; eksik alanlar NULL, iç içe nesne ve diziler JSON metni olarak yazılır. Türler tahmin edilip isteğe bağlı CREATE TABLE eklenir ve seçtiğin veritabanına uygun toplu INSERT'ler üretilir.",
    en: "Keys of all objects become columns; missing ones become NULL and nested objects or arrays are stored as JSON text. Types are guessed, an optional CREATE TABLE added and batched INSERTs written for your database."
  },
  io: {
    accepts: [
      "application/json",
      "text/plain"
    ],
    produces: [
      "application/sql"
    ]
  },
  chainable: true
});
