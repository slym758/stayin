import { defineTool } from "@/core/define";

export default defineTool({
  id: "case-converter",
  category: "text",
  icon: "casesens",
  slug: { tr: "buyuk-kucuk-harf", en: "case-converter" },
  name: { tr: "Büyük/küçük harf çevir", en: "Case converter" },
  summary: { tr: "Metni BÜYÜK, küçük, Başlık, camelCase, snake_case ve daha fazlasına çevir", en: "Switch text to UPPER, lower, Title, camelCase, snake_case and more" },
  keywords: { tr: ["büyük harf", "küçük harf", "harf çevirici", "başlık düzeni", "camelcase"], en: ["uppercase", "lowercase", "title case", "sentence case", "camelcase", "snake case"] },
  howItWorks: {
    tr: "Dönüşüm dilin kurallarına göre yapılır: Türkçede i → İ ve I → ı doğru çevrilir. camelCase, snake_case ve kebab-case her satırı ayrı bir tanımlayıcıya çevirir.",
    en: "Casing follows the language's rules, so Turkish i → İ and I → ı come out right. camelCase, snake_case and kebab-case turn each line into its own identifier.",
  },
  io: { accepts: ["text/plain"], produces: ["text/plain"] },
  chainable: true,
});
