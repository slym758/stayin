import { defineTool } from "@/core/define";

export default defineTool({
  id: "vcard-qr",
  category: "utilities",
  icon: "contact",
  slug: {
    tr: "kartvizit-qr-kod",
    en: "vcard-qr-code"
  },
  name: {
    tr: "Kartvizit QR kodu (vCard)",
    en: "vCard QR code"
  },
  summary: {
    tr: "Kişi bilgilerini rehbere tek dokunuşla ekleten QR kod",
    en: "A QR code that adds your contact details in one tap"
  },
  keywords: {
    tr: [
      "kartvizit qr",
      "vcard",
      "dijital kartvizit"
    ],
    en: [
      "vcard qr code",
      "business card qr",
      "contact qr"
    ]
  },
  howItWorks: {
    tr: "Ad, telefon, e-posta, şirket ve adres bilgilerini gir; vCard 3.0 ya da daha sade MECARD biçiminde QR kod oluşur. Kartvizitine, yaka kartına ya da e-posta imzana ekleyebilirsin. Aynı bilgiyi .vcf dosyası olarak da indirebilirsin.",
    en: "Enter your name, phone, email, company and address to get a vCard 3.0 or the simpler MECARD QR code for business cards, badges or email signatures. You can also download the same details as a .vcf file."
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
