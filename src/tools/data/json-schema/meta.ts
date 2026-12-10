import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-schema",
  category: "data",
  icon: "fileJson",
  slug: {
    tr: "json-schema-olustur",
    en: "json-schema-generator"
  },
  name: {
    tr: "JSON Schema oluşturucu",
    en: "JSON Schema generator"
  },
  summary: {
    tr: "Örnek veriden JSON Schema (2020-12) çıkar",
    en: "Infer a JSON Schema (2020-12) from sample data"
  },
  keywords: {
    tr: [
      "json schema",
      "şema oluştur",
      "json doğrulama şeması"
    ],
    en: [
      "json schema generator",
      "infer json schema",
      "json schema from json"
    ]
  },
  howItWorks: {
    tr: "Türler (string, integer, number, boolean, null, array, object) örnekten çıkarılır; tarih, e-posta, adres ve UUID gibi dizelere format eklenir, dizilerdeki nesneler birleştirilir ve her zaman bulunan alanlar zorunlu sayılır. Sonucu kendi kurallarınla genişletmen için bir taslaktır.",
    en: "Types (string, integer, number, boolean, null, array, object) are inferred; strings like dates, emails, URLs and UUIDs get a format, objects in arrays are merged and keys always present become required. A draft to extend with your own rules."
  },
  io: {
    accepts: [
      "application/json",
      "text/plain"
    ],
    produces: [
      "application/json"
    ]
  },
  chainable: true
});
