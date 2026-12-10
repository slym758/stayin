import { defineTool } from "@/core/define";

export default defineTool({
  id: "wifi-qr",
  category: "utilities",
  icon: "wifi",
  slug: {
    tr: "wifi-qr-kod",
    en: "wifi-qr-code"
  },
  name: {
    tr: "Wi-Fi QR kodu",
    en: "Wi-Fi QR code"
  },
  summary: {
    tr: "Misafirlerin şifre yazmadan bağlanacağı Wi-Fi karekodu",
    en: "A QR code guests scan to join your Wi-Fi without typing"
  },
  keywords: {
    tr: [
      "wifi qr",
      "wifi şifre karekod",
      "misafir wifi"
    ],
    en: [
      "wifi qr code",
      "wifi password qr",
      "guest wifi"
    ]
  },
  howItWorks: {
    tr: "Ağ adını, şifreyi ve güvenlik türünü gir; telefon kameraları için standart WIFI: biçiminde kod oluşur. Okutan cihaz ağa doğrudan bağlanır. Şifre yalnızca bu sayfada işlenir.",
    en: "Enter the network name, password and security type to get a standard WIFI: code phone cameras understand. Scanning joins the network directly. The password is only processed on this page."
  },
  io: {
    accepts: [],
    produces: [
      "image/png",
      "image/svg+xml"
    ]
  },
  chainable: false
});
