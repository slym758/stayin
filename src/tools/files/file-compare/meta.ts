import { defineTool } from "@/core/define";

export default defineTool({
  id: "file-compare",
  category: "files",
  icon: "fiCompare",
  slug: {
    tr: "dosya-karsilastir",
    en: "compare-files"
  },
  name: {
    tr: "İki dosyayı karşılaştır",
    en: "Compare two files"
  },
  summary: {
    tr: "Aynı mı? Özet, boyut ve ilk farklı bayt",
    en: "Identical? Hash, size and first differing byte"
  },
  keywords: {
    tr: [
      "dosya aynı mı",
      "ikili karşılaştırma",
      "checksum karşılaştır"
    ],
    en: [
      "compare files",
      "binary diff",
      "are files identical"
    ]
  },
  howItWorks: {
    tr: "İki dosya seç; SHA-256 özetleri, boyutları, ilk farklı baytın konumu ve kaç baytın farklı olduğu gösterilir. Fark varsa o bölgenin hex dökümü yan yana gelir. İndirme ya da yedeğin bozulmadığını doğrulamak için.",
    en: "Pick two files to see their SHA-256 hashes, sizes, where the first difference is and how many bytes differ, with a hex dump around it. Confirms a download or backup is intact."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
