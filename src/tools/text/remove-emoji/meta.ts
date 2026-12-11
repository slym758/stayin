import { defineTool } from "@/core/define";

export default defineTool({
  id: "remove-emoji",
  category: "text",
  icon: "txNoEmoji",
  slug: {
    tr: "emoji-kaldir",
    en: "remove-emoji"
  },
  name: {
    tr: "Emojileri kaldır",
    en: "Remove emoji"
  },
  summary: {
    tr: "Metindeki tüm emojileri temizle",
    en: "Strip every emoji from text"
  },
  keywords: {
    tr: [
      "emoji sil",
      "emojisiz metin",
      "emoji temizle"
    ],
    en: [
      "remove emoji",
      "strip emoji",
      "delete emojis from text"
    ]
  },
  howItWorks: {
    tr: "Metindeki emojiler (ten rengi, bayrak ve aile gibi birleşik olanlar dahil) silinir, ardından kalan fazla boşluklar düzeltilir. İstersen ★ ♥ ✓ gibi diğer simgeler de kaldırılır. Resmî metin, SMS ve veri temizliği için.",
    en: "Removes every emoji, including combined ones like skin tones, flags and families, then tidies leftover spaces. Optionally other symbols like ★ ♥ ✓ go too. For formal text, SMS and data cleanup."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv",
      "text/markdown"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
