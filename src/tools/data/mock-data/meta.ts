import { defineTool } from "@/core/define";

export default defineTool({
  id: "mock-data",
  category: "data",
  icon: "database",
  slug: {
    tr: "sahte-veri-uret",
    en: "mock-data-generator"
  },
  name: {
    tr: "Sahte veri üretici",
    en: "Mock data generator"
  },
  summary: {
    tr: "Türkçe ya da İngilizce test verisini JSON, CSV ve SQL olarak üret",
    en: "Generate Turkish or English test data as JSON, CSV or SQL"
  },
  keywords: {
    tr: [
      "sahte veri",
      "test verisi",
      "mock data"
    ],
    en: [
      "mock data generator",
      "fake data",
      "test data generator"
    ]
  },
  howItWorks: {
    tr: "Alanları ve türlerini (ad, e-posta, telefon, şehir, adres, tarih, fiyat, UUID, IP, durum ve dahası) seç; istediğin sayıda satır JSON, NDJSON, CSV ya da CREATE TABLE'lı SQL olarak üretilir. Türkçe veri seti gerçekçi Türk ad, şehir ve telefon biçimleri kullanır. Aynı tohum değeri her zaman aynı veriyi verir; testlerin tekrarlanabilir olur.",
    en: "Pick fields and types (name, email, phone, city, address, date, price, UUID, IP, status and more) and get any number of rows as JSON, NDJSON, CSV or SQL with CREATE TABLE. Turkish and English data sets use realistic local names, cities and phone formats. The same seed always gives the same data, so tests are repeatable."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false,
  featured: true
});
