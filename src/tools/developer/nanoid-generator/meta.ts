import { defineTool } from "@/core/define";

export default defineTool({
  id: "nanoid-generator",
  category: "developer",
  icon: "fingerprint",
  slug: {
    tr: "nanoid-uret",
    en: "nanoid-generator"
  },
  name: {
    tr: "NanoID ve rastgele kimlik üretici",
    en: "NanoID & random ID generator"
  },
  summary: {
    tr: "Kısa, URL'ye uygun, istediğin uzunlukta benzersiz kimlikler",
    en: "Short, URL-safe unique IDs of any length"
  },
  keywords: {
    tr: [
      "nanoid",
      "kısa id",
      "rastgele kimlik"
    ],
    en: [
      "nanoid",
      "short id",
      "random id generator"
    ]
  },
  howItWorks: {
    tr: "Kimlikler tarayıcının kriptografik rastgele sayı üreticisiyle ve sapmasız örnekleme ile oluşturulur. Karakter kümesi (URL güvenli, harf-rakam, hex, karışmayan karakterler ya da kendi kümen), uzunluk, adet ve ön ek seçilebilir; kaç bit rastgelelik taşıdığı gösterilir.",
    en: "IDs come from the browser's cryptographic random generator with unbiased sampling. Choose the alphabet (URL-safe, alphanumeric, hex, no look-alikes or your own), length, count and prefix; the entropy in bits is shown."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
