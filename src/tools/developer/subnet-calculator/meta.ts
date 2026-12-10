import { defineTool } from "@/core/define";

export default defineTool({
  id: "subnet-calculator",
  category: "developer",
  icon: "network",
  slug: {
    tr: "alt-ag-hesaplayici",
    en: "subnet-calculator"
  },
  name: {
    tr: "IP alt ağ hesaplayıcı",
    en: "IP subnet calculator"
  },
  summary: {
    tr: "Ağ, yayın, maske, kullanılabilir aralık ve alt ağlara bölme",
    en: "Network, broadcast, mask, usable range and subnetting"
  },
  keywords: {
    tr: [
      "subnet",
      "alt ağ maskesi",
      "cidr hesapla"
    ],
    en: [
      "subnet calculator",
      "cidr calculator",
      "ip calculator"
    ]
  },
  howItWorks: {
    tr: "192.168.1.10/24 ya da 192.168.1.10 255.255.255.0 biçiminde yaz; ağ adresi, yayın adresi, maske, joker maske, ilk ve son kullanılabilir adres, adres sayısı, sınıf ve özel/genel türü hesaplanır. Ağı daha küçük eşit alt ağlara bölebilir, ikili ve ters DNS gösterimlerini kopyalayabilirsin.",
    en: "Type 192.168.1.10/24 or 192.168.1.10 255.255.255.0 to get the network and broadcast addresses, mask, wildcard, first and last usable address, address count, class and whether it is private or public. Split the network into smaller equal subnets and copy the binary and reverse DNS forms."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false,
  featured: true
});
