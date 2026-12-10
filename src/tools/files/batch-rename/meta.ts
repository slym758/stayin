import { defineTool } from "@/core/define";

export default defineTool({
  id: "batch-rename",
  category: "files",
  icon: "fiRename",
  slug: {
    tr: "toplu-dosya-adlandir",
    en: "batch-rename-files"
  },
  name: {
    tr: "Toplu dosya adlandırma",
    en: "Batch rename files"
  },
  summary: {
    tr: "Kalıp, numara, tarih ve bul-değiştir ile yeniden adlandır",
    en: "Rename with patterns, numbers, dates and find-replace"
  },
  keywords: {
    tr: [
      "dosya adı değiştir",
      "toplu isim değiştirme",
      "fotoğraf adlandırma"
    ],
    en: [
      "bulk rename",
      "rename files online",
      "batch file renamer"
    ]
  },
  howItWorks: {
    tr: "Dosyaları ekle ve bir ad kalıbı yaz: {name} eski ad, {n} sıra numarası, {date} değişiklik tarihi, {ext} uzantı. Bul-değiştir, harf düzeni ve web'e uygun ad seçenekleri var; eski ve yeni adlar yan yana görünür. Sonuç yeni adlarla ZIP olarak iner.",
    en: "Add files and write a name pattern: {name} old name, {n} number, {date} modified date, {ext} extension. Find-replace, case and web-safe options are there and old and new names show side by side. The result downloads as a ZIP with the new names."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});
