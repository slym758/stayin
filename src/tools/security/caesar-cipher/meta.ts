import { defineTool } from "@/core/define";

export default defineTool({
  id: "caesar-cipher",
  category: "security",
  icon: "scCaesar",
  slug: {
    tr: "sezar-sifreleme",
    en: "caesar-cipher"
  },
  name: {
    tr: "Sezar şifreleme",
    en: "Caesar cipher"
  },
  summary: {
    tr: "Harfleri alfabede kaydırarak şifrele ve çöz",
    en: "Encrypt and decrypt by shifting letters"
  },
  keywords: {
    tr: [
      "sezar şifresi",
      "kaydırma şifresi",
      "harf kaydırma"
    ],
    en: [
      "caesar cipher",
      "shift cipher",
      "caesar decoder"
    ]
  },
  howItWorks: {
    tr: "Her harf alfabede seçtiğin kadar ileri (şifreleme) ya da geri (çözme) kaydırılır; büyük-küçük harf korunur, rakam ve noktalama aynen kalır. Türkçe 29 harflik alfabe de seçilebilir. Eğitim ve bulmacalar içindir; gerçek gizlilik sağlamaz.",
    en: "Each letter is shifted forward (encrypt) or back (decrypt) by the amount you choose; case is kept and digits and punctuation pass through. A 29-letter Turkish alphabet is available. For learning and puzzles, not real secrecy."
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
