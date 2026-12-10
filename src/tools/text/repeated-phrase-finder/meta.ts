import { defineTool } from "@/core/define";

export default defineTool({
  id: "repeated-phrase-finder",
  category: "text",
  icon: "repeat",
  slug: {
    tr: "tekrar-eden-ifadeleri-bul",
    en: "repeated-phrase-finder"
  },
  name: {
    tr: "Tekrar eden ifadeleri bul",
    en: "Repeated phrase finder"
  },
  summary: {
    tr: "Metinde birden çok kez geçen kelime gruplarını listele",
    en: "List word groups that appear more than once"
  },
  keywords: {
    tr: [
      "tekrar eden ifade",
      "kalıp ifade",
      "klişe bul"
    ],
    en: [
      "repeated phrases",
      "phrase frequency",
      "n-gram finder"
    ]
  },
  howItWorks: {
    tr: "Metin, seçtiğin uzunlukta (2–8 kelime) ardışık kelime gruplarına bölünür ve en az iki kez geçenler sıklığa göre sıralanır. Konuşma metinlerinde, makalelerde ve tezlerde farkında olmadan tekrarladığın kalıpları yakalar.",
    en: "The text is split into consecutive word groups of your chosen length (2–8 words) and those appearing at least twice are listed by frequency. Catches patterns you repeat without noticing in speeches, articles and theses."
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
