import { defineTool } from "@/core/define";

export default defineTool({
  id: "qr-generator",
  category: "utilities",
  icon: "qr",
  slug: {
    tr: "qr-kod-olustur",
    en: "qr-code-generator"
  },
  name: {
    tr: "QR kod oluştur",
    en: "QR code generator"
  },
  summary: {
    tr: "Bağlantı, metin, Wi-Fi, e-posta, SMS, telefon ya da konum için QR kod",
    en: "QR codes for links, text, Wi-Fi, email, SMS, phone or location"
  },
  keywords: {
    tr: [
      "qr kod",
      "karekod",
      "qr yap"
    ],
    en: [
      "qr code generator",
      "make qr",
      "qr svg"
    ]
  },
  howItWorks: {
    tr: "QR kod tamamen tarayıcında çizilir; süresi dolmaz, takip bağlantısı eklenmez. İçerik türünü seç: bağlantı, Wi-Fi, e-posta, SMS, telefon ya da harita konumu. Renk ve hata düzeltme düzeyini ayarlayıp PNG ya da SVG indir.",
    en: "The code is drawn entirely in your browser, never expires and has no tracking redirect. Choose a link, Wi-Fi, email, SMS, phone or map location, adjust colors and error correction, and download PNG or SVG."
  },
  io: {
    accepts: [],
    produces: [
      "image/png",
      "image/svg+xml"
    ]
  },
  chainable: false,
  featured: true
});
