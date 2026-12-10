import { defineTool } from "@/core/define";

export default defineTool({
  id: "jwt-generator",
  category: "security",
  icon: "keyRound",
  slug: {
    tr: "jwt-olustur",
    en: "jwt-generator"
  },
  name: {
    tr: "JWT oluşturucu",
    en: "JWT generator"
  },
  summary: {
    tr: "HS256/384/512 ile imzalı JSON Web Token üret",
    en: "Create HS256/384/512-signed JSON Web Tokens"
  },
  keywords: {
    tr: [
      "jwt oluştur",
      "jwt imzala",
      "token üret"
    ],
    en: [
      "jwt generator",
      "jwt sign",
      "create jwt"
    ]
  },
  howItWorks: {
    tr: "Yükü (payload) JSON olarak yaz, gizli anahtarı ve algoritmayı seç; başlık otomatik eklenir ve jeton WebCrypto HMAC ile cihazında imzalanır. iat, exp ve nbf için tek tıklık düğmeler vardır; kısa anahtarlar için uyarı verilir. Geliştirme ve test ortamları içindir.",
    en: "Write the payload as JSON, choose the secret and algorithm; the header is added and the token signed on your device with WebCrypto HMAC. One-click buttons set iat, exp and nbf, and short secrets get a warning. Meant for development and testing."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
