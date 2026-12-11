import { defineTool } from "@/core/define";

export default defineTool({
  id: "download-time",
  category: "utilities",
  icon: "utDownload",
  slug: {
    tr: "indirme-suresi-hesapla",
    en: "download-time-calculator"
  },
  name: {
    tr: "İndirme süresi hesaplayıcı",
    en: "Download time calculator"
  },
  summary: {
    tr: "Dosya boyutu ve internet hızından kaç dakika sürer",
    en: "How long a download takes at your connection speed"
  },
  keywords: {
    tr: [
      "indirme süresi",
      "mbps mb/s",
      "internet hızı hesaplama"
    ],
    en: [
      "download time",
      "mbps to mb/s",
      "transfer time calculator"
    ]
  },
  howItWorks: {
    tr: "Dosya boyutunu ve bağlantı hızını (Mbps) gir; indirme ya da yükleme süresi, gerçek aktarım hızı (MB/s) ve farklı hızlardaki süreler hesaplanır. Bit ile bayt farkı ve ağ kayıpları hesaba katılır.",
    en: "Enter the file size and connection speed (Mbps) to get the download or upload time, the effective rate in MB/s and times at other speeds. Bits vs bytes and network overhead are accounted for."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
