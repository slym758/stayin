import { defineTool } from "@/core/define";

export default defineTool({
  id: "mime-lookup",
  category: "developer",
  icon: "fileType",
  slug: {
    tr: "mime-turu-bul",
    en: "mime-type-lookup"
  },
  name: {
    tr: "MIME türü bulucu",
    en: "MIME type lookup"
  },
  summary: {
    tr: "Dosya uzantısından Content-Type'ı, türden uzantıyı bul",
    en: "Find the Content-Type for an extension, or the extension for a type"
  },
  keywords: {
    tr: [
      "mime türü",
      "content type",
      "dosya uzantısı"
    ],
    en: [
      "mime type lookup",
      "content type",
      "file extension mime"
    ]
  },
  howItWorks: {
    tr: "Uzantı (.webp), dosya adı (rapor.xlsx) ya da MIME türünün bir parçası (video/) yaz; web, resim, ses, video, ofis belgesi, arşiv ve yazı tipi türlerinden eşleşenler açıklamasıyla listelenir. Sunucu yapılandırması, yükleme doğrulaması ve Content-Type başlıkları için.",
    en: "Type an extension (.webp), a file name (report.xlsx) or part of a MIME type (video/) to list matching web, image, audio, video, office, archive and font types with a description. For server config, upload validation and Content-Type headers."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
