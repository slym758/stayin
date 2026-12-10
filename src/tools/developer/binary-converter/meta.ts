import { defineTool } from "@/core/define";

export default defineTool({
  id: "binary-converter",
  category: "developer",
  icon: "binary",
  slug: {
    tr: "metin-ikili-cevirici",
    en: "text-to-binary"
  },
  name: {
    tr: "Metin ⇄ ikili (binary)",
    en: "Text ⇄ binary"
  },
  summary: {
    tr: "Metni 0 ve 1'lere, ikili kodu metne çevir",
    en: "Turn text into 0s and 1s and back"
  },
  keywords: {
    tr: [
      "binary çevir",
      "ikili kod",
      "metni binarye çevir"
    ],
    en: [
      "text to binary",
      "binary to text",
      "binary translator"
    ]
  },
  howItWorks: {
    tr: "Her UTF-8 baytı sekiz haneli ikili sayı olur (A = 01000001); ters yönde boşluklu ya da bitişik ikili kod metne çevrilir. Bilgisayarların metni nasıl sakladığını göstermek, bulmaca ve ödevler için.",
    en: "Each UTF-8 byte becomes an eight-digit binary number (A = 01000001); in reverse, spaced or unbroken binary is turned back into text. For showing how computers store text, puzzles and homework."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
