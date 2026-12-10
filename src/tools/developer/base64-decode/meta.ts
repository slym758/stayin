import { defineTool } from "@/core/define";

export default defineTool({
  id: "base64-decode",
  category: "developer",
  icon: "code",
  slug: {
    tr: "base64-coz",
    en: "base64-decode"
  },
  name: {
    tr: "Base64 çöz",
    en: "Base64 decoder"
  },
  summary: {
    tr: "Base64 metnini okunabilir yazıya geri çevir",
    en: "Turn Base64 back into readable text"
  },
  keywords: {
    tr: [
      "base64 çöz",
      "base64 decode",
      "base64 metin"
    ],
    en: [
      "base64 decode",
      "base64 to text",
      "decode base64 string"
    ]
  },
  howItWorks: {
    tr: "Standart ve URL güvenli (- ve _ içeren) Base64 kabul edilir, eksik = dolgusu tamamlanır, boşluk ve satır sonları yok sayılır. Çözülen baytlar UTF-8 olarak okunur, böylece Türkçe harfler ve emoji doğru gelir. Kodlamak için 'Base64 kodla / çöz' aracını kullan.",
    en: "Standard and URL-safe (with - and _) Base64 are accepted, missing = padding is added and spaces and line breaks ignored. The bytes are read as UTF-8, so accented letters and emoji come out right. To encode, use the Base64 encode/decode tool."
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
