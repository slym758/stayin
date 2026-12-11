import { defineTool } from "@/core/define";

export default defineTool({
  id: "luhn-validator",
  category: "developer",
  icon: "vCard",
  slug: {
    tr: "kart-numarasi-dogrula",
    en: "luhn-card-validator"
  },
  name: {
    tr: "Kart numarası doğrulama (Luhn)",
    en: "Card number validator (Luhn)"
  },
  summary: {
    tr: "Luhn kontrolü ve kart türü (Visa, Mastercard, Troy…)",
    en: "Luhn check and card brand (Visa, Mastercard, Troy…)"
  },
  keywords: {
    tr: [
      "luhn algoritması",
      "kart numarası kontrol",
      "kredi kartı doğrulama"
    ],
    en: [
      "luhn check",
      "card number validator",
      "credit card checksum"
    ]
  },
  howItWorks: {
    tr: "Alt alta numaraları yapıştır; her biri Luhn (mod 10) algoritmasıyla denetlenir ve ilk hanelerinden kart türü (Visa, Mastercard, American Express, Troy…) tahmin edilir. Ödeme formu geliştirirken test numaralarını denemek için; numara hiçbir yere gönderilmez.",
    en: "Paste numbers one per line; each is checked with the Luhn (mod 10) algorithm and the brand (Visa, Mastercard, American Express, Troy…) is guessed from the first digits. For trying test numbers while building payment forms; nothing is sent anywhere."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
