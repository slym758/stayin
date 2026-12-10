import { defineTool } from "@/core/define";

export default defineTool({
  id: "prime-checker",
  category: "utilities",
  icon: "hash",
  slug: {
    tr: "asal-sayi-kontrol",
    en: "prime-number-checker"
  },
  name: {
    tr: "Asal sayı kontrolü",
    en: "Prime number checker"
  },
  summary: {
    tr: "Sayı asal mı? Asal çarpanları, önceki ve sonraki asal",
    en: "Is it prime? Prime factors and the nearest primes"
  },
  keywords: {
    tr: [
      "asal sayı",
      "asal çarpan",
      "çarpanlara ayır"
    ],
    en: [
      "prime checker",
      "prime factorization",
      "is it prime"
    ]
  },
  howItWorks: {
    tr: "Sayı asal çarpanlarına ayrılır (ör. 360 = 2³ × 3² × 5); tek çarpanı kendisiyse asaldır. Bölen sayısı ile en yakın önceki ve sonraki asal da bulunur. JavaScript'in güvenli tam sayı sınırına kadar çalışır.",
    en: "The number is broken into prime factors (e.g. 360 = 2³ × 3² × 5); if its only factor is itself, it's prime. You also get the number of divisors and the nearest primes either side. Works up to JavaScript's safe integer limit."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
