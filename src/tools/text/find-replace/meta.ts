import { defineTool } from "@/core/define";

export default defineTool({
  id: "find-replace",
  category: "text",
  icon: "replace",
  slug: {
    tr: "bul-ve-degistir",
    en: "find-and-replace"
  },
  name: {
    tr: "Bul ve değiştir",
    en: "Find and replace"
  },
  summary: {
    tr: "Metinde düz yazı ya da regex ile arayıp toplu değiştir",
    en: "Replace text in bulk with plain or regex search"
  },
  keywords: {
    tr: [
      "bul değiştir",
      "toplu değiştir",
      "metin değiştir",
      "regex değiştir"
    ],
    en: [
      "find and replace",
      "replace text",
      "bulk replace",
      "regex replace"
    ]
  },
  howItWorks: {
    tr: "Aranan ifadenin bütün geçişleri değiştirilir. Büyük/küçük harfe duyarlılık ve 'yalnızca tam kelime' (kedi'yi değiştirip kedimiz'e dokunmamak) seçilebilir. Regex açıkken $1, $2 ile yakalanan grupları kullanabilir, yerine koyulacak metinde \\n ile satır sonu ekleyebilirsin.",
    en: "Every match is replaced. Choose case sensitivity and 'whole words only' (replace cat without touching category). With regex on you can use $1, $2 for captured groups, and \\n in the replacement adds a line break."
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
  chainable: true,
  featured: true
});
