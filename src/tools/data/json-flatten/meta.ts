import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-flatten",
  category: "data",
  icon: "layers",
  slug: {
    tr: "json-duzlestir",
    en: "json-flatten"
  },
  name: {
    tr: "JSON düzleştir",
    en: "JSON flatten"
  },
  summary: {
    tr: "İç içe nesneleri a.b.c anahtarlarına aç",
    en: "Turn nested objects into a.b.c keys"
  },
  keywords: {
    tr: [
      "json düzleştir",
      "iç içe json",
      "json flatten"
    ],
    en: [
      "json flatten",
      "flatten nested json",
      "dot notation"
    ]
  },
  howItWorks: {
    tr: "Her yaprak değer, yolunu gösteren tek bir anahtarla yazılır (kullanici.adres.sehir); ayırıcıyı ve dizilerin a.0 ya da a[0] biçiminde yazılmasını seçebilirsin. Hesap tablosuna aktarmak, çeviri dosyalarını karşılaştırmak ve ortam değişkeni üretmek için.",
    en: "Every leaf value is written with a single key showing its path (user.address.city); pick the separator and whether arrays become a.0 or a[0]. For spreadsheets, comparing translation files and generating environment variables."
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
