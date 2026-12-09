import { defineTool } from "@/core/define";

export default defineTool({
  id: "zip-extract",
  category: "files",
  icon: "unzip",
  slug: { tr: "zip-ac", en: "unzip" },
  name: { tr: "ZIP aç", en: "Unzip files" },
  summary: { tr: "ZIP arşivinin içindekileri gör ve tek tek indir", en: "See what is inside a ZIP and download files one by one" },
  keywords: { tr: ["zip çıkar", "arşiv aç", "zip içeriği", "rar değil zip"], en: ["extract zip", "open zip", "zip viewer", "unzip online"] },
  howItWorks: {
    tr: "Arşiv tarayıcında açılır ve içindeki her dosya ayrı ayrı listelenir. Çıkan dosyaları indirebilir ya da doğrudan başka bir araca gönderebilirsin: örneğin ZIP'teki resimleri sıkıştır.",
    en: "The archive is opened in your browser and every file inside is listed. Download them or send them straight to another tool, for example to compress the images in a ZIP.",
  },
  io: { accepts: ["application/zip", "application/x-zip-compressed"], produces: ["*/*"] },
  chainable: true,
  worker: true,
});
