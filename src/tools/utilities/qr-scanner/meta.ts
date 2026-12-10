import { defineTool } from "@/core/define";

export default defineTool({
  id: "qr-scanner",
  category: "utilities",
  icon: "scanLine",
  slug: {
    tr: "qr-kod-okuyucu",
    en: "qr-code-scanner"
  },
  name: {
    tr: "QR kod okuyucu",
    en: "QR code scanner"
  },
  summary: {
    tr: "Kamerayla ya da görselden QR kod oku; Wi-Fi ve kartvizitleri çöz",
    en: "Read QR codes from your camera or an image; decodes Wi-Fi and contacts"
  },
  keywords: {
    tr: [
      "qr okuyucu",
      "karekod okut",
      "görselden qr oku"
    ],
    en: [
      "qr code scanner",
      "scan qr from image",
      "qr reader online"
    ]
  },
  howItWorks: {
    tr: "Kamerayı aç, görsel seç ya da ekran görüntüsünü yapıştır; kod cihazında çözülür. Wi-Fi kodlarında ağ adı ve şifre, kartvizitlerde kişi bilgileri ayrı ayrı gösterilir. Bağlantılar otomatik açılmaz; önce adresi görüp karar verirsin. Tarayıcın destekliyorsa ürün barkodları da okunur.",
    en: "Open the camera, pick an image or paste a screenshot; decoding happens on your device. Wi-Fi codes show the network and password, contact codes their details. Links never open automatically, so you can check the address first. Product barcodes are read too where the browser supports it."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});
