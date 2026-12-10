import { defineTool } from "@/core/define";

export default defineTool({
  id: "duplicate-files",
  category: "files",
  icon: "fiDupes",
  slug: {
    tr: "kopya-dosya-bul",
    en: "duplicate-file-finder"
  },
  name: {
    tr: "Kopya dosya bulucu",
    en: "Duplicate file finder"
  },
  summary: {
    tr: "Klasördeki aynı içerikli dosyaları bul",
    en: "Find files with identical content in a folder"
  },
  keywords: {
    tr: [
      "aynı dosyaları bul",
      "kopya fotoğraf",
      "disk temizliği"
    ],
    en: [
      "duplicate finder",
      "find duplicate files",
      "duplicate photos"
    ]
  },
  howItWorks: {
    tr: "Bir klasör ya da dosyalar seç; aynı boyuttaki dosyaların SHA-256 özeti alınır ve içeriği birebir aynı olanlar gruplanır. Adı farklı kopyalar da yakalanır. Kaç bayt boşa gittiği gösterilir; hiçbir dosya silinmez.",
    en: "Choose a folder or files; files of equal size are hashed with SHA-256 and identical ones are grouped, even under different names. Wasted space is shown; nothing is deleted."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
