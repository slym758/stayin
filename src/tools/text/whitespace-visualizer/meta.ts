import { defineTool } from "@/core/define";

export default defineTool({
  id: "whitespace-visualizer",
  category: "text",
  icon: "whitespace",
  slug: {
    tr: "gorunmez-karakterleri-goster",
    en: "whitespace-visualizer"
  },
  name: {
    tr: "Görünmez karakterleri göster",
    en: "Whitespace visualizer"
  },
  summary: {
    tr: "Boşluk, sekme ve gizli karakterleri görünür yap",
    en: "Reveal spaces, tabs and hidden characters"
  },
  keywords: {
    tr: [
      "görünmez karakter",
      "sıfır genişlik boşluk",
      "gizli karakter bul",
      "boşluk göster"
    ],
    en: [
      "whitespace visualizer",
      "show invisible characters",
      "zero width space",
      "find hidden characters"
    ]
  },
  howItWorks: {
    tr: "Boşluklar ·, sekmeler →, bölünmez boşluklar ⍽, satır sonları ↵ olarak gösterilir; sıfır genişlikli boşluk, BOM, yumuşak tire ve yön işaretleri [ZWSP] gibi etiketlerle yazılır. Bir formun neden kabul etmediği, iki aynı görünen kelimenin neden eşleşmediği ya da koddaki garip hataların kaynağı genelde budur.",
    en: "Spaces show as ·, tabs as →, no-break spaces as ⍽ and line ends as ↵; zero-width spaces, BOMs, soft hyphens and direction marks appear as labels like [ZWSP]. This is often why a form rejects input, two identical-looking words don't match, or code fails strangely."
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
