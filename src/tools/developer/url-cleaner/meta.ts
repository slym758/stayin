import { defineTool } from "@/core/define";

export default defineTool({
  id: "url-cleaner",
  category: "developer",
  icon: "shieldLink",
  slug: {
    tr: "url-temizleyici",
    en: "url-cleaner"
  },
  name: {
    tr: "Bağlantı izleyici temizleyici",
    en: "URL cleaner"
  },
  summary: {
    tr: "Linklerden utm_, fbclid, gclid gibi izleme parametrelerini sil",
    en: "Strip utm_, fbclid, gclid and other tracking from links"
  },
  keywords: {
    tr: [
      "link temizle",
      "fbclid sil",
      "izleme parametresi",
      "utm sil"
    ],
    en: [
      "url cleaner",
      "remove tracking",
      "remove fbclid",
      "clean link"
    ]
  },
  howItWorks: {
    tr: "Metindeki bütün linkler bulunur ve reklam/izleme parametreleri (utm_*, fbclid, gclid, msclkid, igshid, mc_eid, _hsenc ve dahası) silinir; sayfanın çalışması için gereken parametreler (id gibi) korunur. Paylaşmadan önce linklerini temizleyerek seni izlemelerini zorlaştırırsın.",
    en: "Every link in the text is found and ad/tracking parameters (utm_*, fbclid, gclid, msclkid, igshid, mc_eid, _hsenc and more) are removed, while parameters the page needs (like id) stay. Clean links before sharing to make you harder to track."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
