import { defineTool } from "@/core/define";

export default defineTool({
  id: "base32-encoder",
  category: "developer",
  icon: "key",
  slug: {
    tr: "base32-kodla-coz",
    en: "base32-encode-decode"
  },
  name: {
    tr: "Base32 kodla / çöz",
    en: "Base32 encode / decode"
  },
  summary: {
    tr: "RFC 4648 Base32 (2FA gizli anahtarlarının biçimi)",
    en: "RFC 4648 Base32 (the format of 2FA secrets)"
  },
  keywords: {
    tr: [
      "base32",
      "base32 çöz",
      "2fa anahtar"
    ],
    en: [
      "base32 encode",
      "base32 decode",
      "rfc 4648"
    ]
  },
  howItWorks: {
    tr: "Metin UTF-8 baytlarına, sonra A–Z ve 2–7 harflerinden oluşan Base32'ye çevrilir; = dolgusu isteğe bağlıdır. Çözerken boşluk, tire ve küçük harf kabul edilir. Google Authenticator gibi uygulamaların gizli anahtarları bu biçimdedir.",
    en: "Text is turned into UTF-8 bytes, then into Base32 using A–Z and 2–7; = padding is optional. Decoding accepts spaces, dashes and lowercase. Authenticator app secrets use this format."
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
