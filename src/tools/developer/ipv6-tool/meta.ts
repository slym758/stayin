import { defineTool } from "@/core/define";

export default defineTool({
  id: "ipv6-tool",
  category: "developer",
  icon: "network",
  slug: {
    tr: "ipv6-hesaplayici",
    en: "ipv6-calculator"
  },
  name: {
    tr: "IPv6 genişlet / kısalt",
    en: "IPv6 expand / compress"
  },
  summary: {
    tr: "IPv6 adresini tam yaz, kısalt, türünü ve ağ aralığını bul",
    en: "Expand, compress and analyse an IPv6 address and prefix"
  },
  keywords: {
    tr: [
      "ipv6",
      "ipv6 kısalt",
      "ipv6 alt ağ"
    ],
    en: [
      "ipv6 expand",
      "ipv6 compress",
      "ipv6 subnet calculator"
    ]
  },
  howItWorks: {
    tr: "Adres RFC 5952'ye göre kısaltılır (en uzun sıfır dizisi ::) ve 32 haneli tam haliyle yazılır. Yerel bağlantı, benzersiz yerel, çok noktaya yayın gibi türü bulunur; /önek verirsen ağ, ilk-son adres ve içindeki /64 sayısı hesaplanır. Ters DNS (ip6.arpa) adı da üretilir.",
    en: "The address is compressed per RFC 5952 (the longest zero run becomes ::) and written in full 32-digit form. Its type (link-local, unique local, multicast…) is identified; with a /prefix the network, first and last address and number of /64s are calculated. The reverse DNS (ip6.arpa) name is built too."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
