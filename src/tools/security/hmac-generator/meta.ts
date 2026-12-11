import { defineTool } from "@/core/define";

export default defineTool({
  id: "hmac-generator",
  category: "security",
  icon: "scHmac",
  slug: {
    tr: "hmac-olustur",
    en: "hmac-generator"
  },
  name: {
    tr: "HMAC üretici",
    en: "HMAC generator"
  },
  summary: {
    tr: "Gizli anahtarla HMAC-SHA256 imzası oluştur",
    en: "Create an HMAC-SHA256 signature with a secret key"
  },
  keywords: {
    tr: [
      "hmac sha256",
      "webhook imzası",
      "mesaj imzalama"
    ],
    en: [
      "hmac generator",
      "hmac sha256",
      "webhook signature"
    ]
  },
  howItWorks: {
    tr: "Gizli anahtarı ve mesajı gir, algoritmayı seç (SHA-1, 256, 384, 512); HMAC imzası hex, Base64 ve Base64URL olarak hesaplanır. Webhook imzalarını ve API isteklerini doğrulamak için; tarayıcının Web Crypto API'siyle çalışır.",
    en: "Enter a secret key and message and choose the algorithm (SHA-1, 256, 384, 512); the HMAC is shown as hex, Base64 and Base64URL. For verifying webhook signatures and API requests; runs on the browser's Web Crypto API."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
