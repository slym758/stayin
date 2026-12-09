import { defineTool } from "@/core/define";

export default defineTool({
  id: "zip-create",
  category: "files",
  icon: "archive",
  slug: { tr: "zip-olustur", en: "create-zip" },
  name: { tr: "ZIP oluştur", en: "Create ZIP" },
  summary: { tr: "Dosyaları tek bir sıkıştırılmış ZIP arşivinde topla", en: "Pack files into one compressed ZIP archive" },
  keywords: { tr: ["zip yap", "sıkıştır", "arşiv", "dosyaları birleştir", "klasör zip"], en: ["make zip", "compress files", "archive", "zip files", "zip folder"] },
  howItWorks: {
    tr: "Dosyalar tarayıcında Deflate ile sıkıştırılıp standart bir ZIP dosyasına yazılır; Windows, macOS ve telefonlar ek program olmadan açar. Aynı adlı dosyalara numara eklenir.",
    en: "Files are compressed with Deflate in your browser and written to a standard ZIP that Windows, macOS and phones open without extra software. Files with the same name get a number added.",
  },
  io: { accepts: ["*/*"], produces: ["application/zip"], multiple: true },
  chainable: true,
  worker: true,
});
