import { defineTool } from "@/core/define";

export default defineTool({
  id: "bubble-text",
  category: "text",
  icon: "fancy",
  slug: {
    tr: "balon-yazi",
    en: "bubble-text"
  },
  name: {
    tr: "Balon ve kutu yazı",
    en: "Bubble text"
  },
  summary: {
    tr: "Ⓒⓘⓡⓒⓛⓔ ve 🅂🅀🅄🄰🅁🄴 harflerle yazı",
    en: "Ⓒⓘⓡⓒⓛⓔⓓ and 🅂🅀🅄🄰🅁🄴🄳 letters"
  },
  keywords: {
    tr: [
      "balon yazı",
      "daire içinde harf",
      "kutu harf"
    ],
    en: [
      "bubble text",
      "circle letters",
      "square letters"
    ]
  },
  howItWorks: {
    tr: "Harfler daire ya da kare içindeki Unicode karşılıklarıyla değiştirilir; açık ve dolu (siyah) iki türü var. Rakamlar da desteklenir. Göz alıcı başlıklar ve kullanıcı adları için; bazı eski cihazlarda kutu olarak görünebilir.",
    en: "Letters are swapped for circled or squared Unicode versions, in outline and filled styles. Digits work too. For eye-catching headings and usernames; very old devices may show boxes."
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
