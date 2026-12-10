import { defineTool } from "@/core/define";

export default defineTool({
  id: "ip-range-to-cidr",
  category: "developer",
  icon: "route",
  slug: {
    tr: "ip-araligi-cidr",
    en: "ip-range-to-cidr"
  },
  name: {
    tr: "IP aralığı ⇄ CIDR",
    en: "IP range ⇄ CIDR"
  },
  summary: {
    tr: "Başlangıç-bitiş aralığını en az CIDR bloğuyla yaz",
    en: "Cover a start–end range with the fewest CIDR blocks"
  },
  keywords: {
    tr: [
      "ip aralığı",
      "cidr dönüştür",
      "firewall kuralı"
    ],
    en: [
      "ip range to cidr",
      "cidr to range",
      "firewall rules"
    ]
  },
  howItWorks: {
    tr: "Verdiğin iki IPv4 adresi arasındaki aralığı tam olarak kapsayan en kısa CIDR listesi hesaplanır; güvenlik duvarı ve erişim listesi kuralları yazarken işe yarar. Diğer yönde bir CIDR bloğunun ilk ve son adresi ile adres sayısı gösterilir.",
    en: "The shortest list of CIDR blocks that exactly covers the range between two IPv4 addresses is calculated, handy for firewall and access-list rules. The other way, a CIDR block's first and last address and size are shown."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
