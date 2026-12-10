import { defineTool } from "@/core/define";

export default defineTool({
  id: "http-status",
  category: "developer",
  icon: "server",
  slug: {
    tr: "http-durum-kodlari",
    en: "http-status-codes"
  },
  name: {
    tr: "HTTP durum kodları",
    en: "HTTP status codes"
  },
  summary: {
    tr: "Bütün yaygın HTTP kodları ve ne anlama geldikleri, aranabilir",
    en: "Every common HTTP status code explained, searchable"
  },
  keywords: {
    tr: [
      "http kodu",
      "404 nedir",
      "durum kodu"
    ],
    en: [
      "http status codes",
      "what is 404",
      "http error codes"
    ]
  },
  howItWorks: {
    tr: "1xx'ten 5xx'e kadar yaygın HTTP durum kodlarının adı ve kısa, pratik bir açıklaması gruplara ayrılmış olarak listelenir. Koda (40) ya da kelimeye (yönlendirme, timeout) göre arayabilirsin; 301 ile 308 ya da 401 ile 403 arasındaki farkı hızla görmek için.",
    en: "Common HTTP status codes from 1xx to 5xx are listed by group with their name and a short, practical explanation. Search by code (40) or word (redirect, timeout) to quickly see the difference between, say, 301 and 308 or 401 and 403."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
