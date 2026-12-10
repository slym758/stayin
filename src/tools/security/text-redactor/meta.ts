import { defineTool } from "@/core/define";

export default defineTool({
  id: "text-redactor",
  category: "security",
  icon: "eraser",
  slug: {
    tr: "kisisel-veri-gizle",
    en: "text-redactor"
  },
  name: {
    tr: "Kişisel veri gizleyici",
    en: "Text redactor"
  },
  summary: {
    tr: "Metindeki e-posta, telefon, TCKN, IBAN ve kart numaralarını maskele",
    en: "Mask emails, phones, ID, IBAN and card numbers in text"
  },
  keywords: {
    tr: [
      "kişisel veri maskeleme",
      "kvkk",
      "tckn gizle"
    ],
    en: [
      "redact text",
      "mask personal data",
      "pii redaction"
    ]
  },
  howItWorks: {
    tr: "Metni yapıştır; e-posta, telefon, T.C. kimlik no, IBAN, kart numarası, IP ve tarih bulunup etiketle, blokla ya da son 4 hane görünecek şekilde gizlenir. Kimlik, kart ve IBAN numaraları kontrol haneleriyle doğrulanır. Ekran görüntüsü, destek talebi ya da yapay zekâya göndermeden önce kişisel verileri temizlemek için.",
    en: "Paste text to find emails, phones, Turkish IDs, IBANs, card numbers, IPs and dates and mask them with labels, blocks or only the last 4 digits shown. IDs, cards and IBANs are verified by check digits. Clean personal data before sharing screenshots, support tickets or prompts to an AI."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});
