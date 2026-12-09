import { defineTool } from "@/core/define";

export default defineTool({
  id: "image-to-ico",
  category: "image",
  icon: "ico",
  slug: {
    tr: "resimden-ico",
    en: "image-to-ico"
  },
  name: {
    tr: "Resimden ICO",
    en: "Image to ICO"
  },
  summary: {
    tr: "PNG ya da JPG'den çok boyutlu bir .ico dosyası yap",
    en: "Make a multi-size .ico file from a PNG or JPG"
  },
  keywords: {
    tr: [
      "ico yap",
      "png ico",
      "ikon dosyası",
      "windows ikon",
      "favicon.ico"
    ],
    en: [
      "png to ico",
      "image to ico",
      "ico converter",
      "windows icon",
      "favicon.ico"
    ]
  },
  howItWorks: {
    tr: ".ico dosyası aynı ikonun birden çok boyutunu içinde taşır; Windows ve tarayıcı duruma göre uygun olanı seçer. İstediğin boyutları işaretle (16'dan 256'ya kadar); her biri büyük bir ana görüntüden adım adım küçültülerek keskin tutulur. Kare olmayan resimler kenar boşluğuyla sığdırılır ya da kırpılarak doldurulur. Saydamlık korunur.",
    en: "An .ico file carries several sizes of the same icon; Windows and browsers pick the right one. Tick the sizes you want (16 to 256); each is scaled down step by step from a large master to stay crisp. Non-square images are fitted with margins or cropped to fill. Transparency is kept."
  },
  io: {
    accepts: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/bmp",
      "image/avif"
    ],
    produces: [
      "image/x-icon"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});
