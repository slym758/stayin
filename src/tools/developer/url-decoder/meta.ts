import { defineTool } from "@/core/define";

export default defineTool({
  id: "url-decoder",
  category: "developer",
  icon: "link",
  slug: {
    tr: "url-coz",
    en: "url-decode"
  },
  name: {
    tr: "URL çöz",
    en: "URL decoder"
  },
  summary: {
    tr: "%C3%A7 gibi yüzde kodlarını okunur karakterlere çevir",
    en: "Turn percent codes like %C3%A9 back into characters"
  },
  keywords: {
    tr: [
      "url çöz",
      "url decode",
      "yüzde kodlama çöz"
    ],
    en: [
      "url decode",
      "percent decode",
      "decode url online"
    ]
  },
  howItWorks: {
    tr: "Adreslerdeki ve sorgu parametrelerindeki %XX kodları ve + işaretleri (boşluk) çözülür; Türkçe harfler ve emoji UTF-8 olarak doğru birleştirilir. Bozuk bir kod varsa hangisi olduğu gösterilir. Paylaşılan uzun, okunmaz linkleri anlamak için.",
    en: "%XX codes and + signs (spaces) in addresses and query parameters are decoded; accented letters and emoji are rebuilt as UTF-8. A broken code is pointed out. Makes long unreadable shared links understandable."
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
