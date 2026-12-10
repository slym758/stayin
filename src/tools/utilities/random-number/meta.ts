import { defineTool } from "@/core/define";

export default defineTool({
  id: "random-number",
  category: "utilities",
  icon: "hash",
  slug: {
    tr: "rastgele-sayi-uret",
    en: "random-number-generator"
  },
  name: {
    tr: "Rastgele sayı üretici",
    en: "Random number generator"
  },
  summary: {
    tr: "Aralıkta tekrarsız, sıralı ya da ondalıklı rastgele sayılar",
    en: "Random numbers in a range: unique, sorted or decimal"
  },
  keywords: {
    tr: [
      "rastgele sayı",
      "sayı çek",
      "kura sayısı"
    ],
    en: [
      "random number generator",
      "random number picker",
      "rng"
    ]
  },
  howItWorks: {
    tr: "En küçük ve en büyük değeri, kaç sayı istediğini gir; tekrarsız seçersen her sayı bir kez çıkar (çekiliş numarası gibi). Ondalıklı modda basamak sayısını belirleyebilirsin. Sayılar tarayıcının kriptografik üreteciyle, her değere eşit olasılıkla seçilir.",
    en: "Enter a min, a max and how many numbers you want; with no repeats each number appears once, as in a raffle. Decimal mode lets you set the number of places. Numbers come from the browser's cryptographic generator with every value equally likely."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});
