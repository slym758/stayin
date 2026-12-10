import { defineTool } from "@/core/define";

export default defineTool({
  id: "folder-inspector",
  category: "files",
  icon: "fiFolder",
  slug: {
    tr: "klasor-boyutu-analiz",
    en: "folder-size-analyzer"
  },
  name: {
    tr: "Klasör boyutu analizi",
    en: "Folder size analyzer"
  },
  summary: {
    tr: "Yer kaplayan dosya türlerini ve en büyük dosyaları gör",
    en: "See which file types and files take up space"
  },
  keywords: {
    tr: [
      "klasör boyutu",
      "disk kullanımı",
      "büyük dosyalar"
    ],
    en: [
      "folder size",
      "disk usage",
      "largest files"
    ]
  },
  howItWorks: {
    tr: "Bir klasör seç; dosya ve alt klasör sayısı, toplam boyut, uzantılara göre dağılım, en büyük 20 dosya ve en son değişenler listelenir. Yalnızca adlar, boyutlar ve tarihler okunur; içerik açılmaz.",
    en: "Pick a folder to see file and subfolder counts, total size, a breakdown by extension, the 20 largest files and the latest changes. Only names, sizes and dates are read; contents are not opened."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
