import { defineTool } from "@/core/define";

export default defineTool({
  id: "totp-generator",
  category: "security",
  icon: "shieldCheck",
  slug: {
    tr: "totp-2fa-kod",
    en: "totp-generator"
  },
  name: {
    tr: "TOTP / 2FA kod üretici",
    en: "TOTP / 2FA code generator"
  },
  summary: {
    tr: "İki adımlı doğrulama kodları, gizli anahtar ve QR kodu",
    en: "Two-factor codes, secrets and QR codes for authenticator apps"
  },
  keywords: {
    tr: [
      "2fa",
      "totp",
      "google authenticator"
    ],
    en: [
      "totp generator",
      "2fa code",
      "authenticator qr code"
    ]
  },
  howItWorks: {
    tr: "RFC 6238'e göre zamana dayalı tek kullanımlık kodlar WebCrypto HMAC ile cihazında hesaplanır; geri sayım çubuğu, önceki ve sonraki kod gösterilir. Yeni bir Base32 gizli anahtar üretebilir, otpauth:// adresini ve doğrulama uygulamalarının okuyabileceği QR kodunu oluşturabilirsin. Kendi uygulamanın 2FA özelliğini test etmek için idealdir.",
    en: "Time-based one-time codes per RFC 6238 are computed on your device with WebCrypto HMAC, with a countdown bar and the previous and next code. Generate a new Base32 secret and build the otpauth:// URI and a QR code authenticator apps can scan. Ideal for testing your own app's 2FA."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
