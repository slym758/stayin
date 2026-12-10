import { defineTool } from "@/core/define";

export default defineTool({
  id: "gcd-lcm",
  category: "utilities",
  icon: "divide",
  slug: {
    tr: "ebob-ekok-hesapla",
    en: "gcd-lcm-calculator"
  },
  name: {
    tr: "EBOB ve EKOK hesaplayıcı",
    en: "GCD & LCM calculator"
  },
  summary: {
    tr: "İki ya da daha fazla sayının en büyük ortak böleni ve en küçük ortak katı",
    en: "Greatest common divisor and least common multiple"
  },
  keywords: {
    tr: [
      "ebob",
      "ekok",
      "obeb"
    ],
    en: [
      "gcd calculator",
      "lcm calculator",
      "greatest common divisor"
    ]
  },
  howItWorks: {
    tr: "Öklid algoritmasıyla EBOB, ardından EKOK = a × b / EBOB ile en küçük ortak kat hesaplanır; istediğin kadar sayı girebilirsin. Her sayının asal çarpanları da gösterilir, böylece sonucu elle doğrulayabilirsin.",
    en: "The GCD is found with Euclid's algorithm and the LCM as a × b / GCD, for as many numbers as you like. Each number's prime factors are listed so you can check the result by hand."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
