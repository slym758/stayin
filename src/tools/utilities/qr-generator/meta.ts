import { defineTool } from "@/core/define";

export default defineTool({
  id: "qr-generator",
  category: "utilities",
  icon: "qr",
  slug: { tr: "qr-kod-olustur", en: "qr-code-generator" },
  name: { tr: "QR kod oluştur", en: "QR code generator" },
  summary: { tr: "Bağlantı, metin ya da Wi-Fi bilgisi için QR kod yap, PNG veya SVG indir", en: "Make a QR code for a link, text or Wi-Fi and download PNG or SVG" },
  keywords: { tr: ["qr kod", "karekod", "wifi qr", "link qr", "qr yap"], en: ["qr code", "wifi qr", "link to qr", "make qr", "qr svg"] },
  howItWorks: {
    tr: "QR kod tamamen tarayıcında çizilir; süresi dolmaz, takip bağlantısı eklenmez. Wi-Fi seçeneği, telefon kamerasıyla okutulunca ağa doğrudan bağlanan kod üretir.",
    en: "The code is drawn entirely in your browser, never expires and has no tracking redirect. The Wi-Fi option makes a code that joins the network when scanned with a phone camera.",
  },
  io: { accepts: [], produces: ["image/png", "image/svg+xml"] },
  chainable: false,
  featured: true,
});
