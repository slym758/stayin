import { defineTool } from "@/core/define";

export default defineTool({
  id: "cursive-text-generator",
  category: "text",
  icon: "fancy",
  slug: {
    tr: "el-yazisi-olusturucu",
    en: "cursive-text-generator"
  },
  name: {
    tr: "El yazısı oluşturucu",
    en: "Cursive text generator"
  },
  summary: {
    tr: "𝒮𝒾𝓈 𝓈𝓉𝒾𝓁𝒾 el yazısı Unicode harfler",
    en: "𝒮𝒸𝓇𝒾𝓅𝓉 cursive Unicode letters"
  },
  keywords: {
    tr: [
      "el yazısı",
      "süslü yazı",
      "kaligrafi yazı"
    ],
    en: [
      "cursive text",
      "script font copy paste",
      "calligraphy text"
    ]
  },
  howItWorks: {
    tr: "Harfler Unicode'un el yazısı (script) harfleriyle değiştirilir; eksik harfler için standart ℬ, ℰ, ℱ gibi karşılıklar kullanılır. Davetiyeler, profil adları ve süslü başlıklar için. Daha fazla stil için 'Süslü yazı oluşturucu'ya bak.",
    en: "Letters are swapped for Unicode script letters, with the standard ℬ, ℰ, ℱ forms filling the gaps. For invitations, profile names and decorative headings. See the fancy text generator for more styles."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv",
      "text/markdown",
      "text/html"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
