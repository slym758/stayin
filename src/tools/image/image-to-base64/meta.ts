import { defineTool } from "@/core/define";

export default defineTool({
  id: "image-to-base64",
  category: "image",
  icon: "binary",
  slug: {
    tr: "resimden-base64",
    en: "image-to-base64"
  },
  name: {
    tr: "Resimden Base64",
    en: "Image to Base64"
  },
  summary: {
    tr: "Resmi HTML, CSS ya da Markdown'a gömülebilir Base64 koduna çevir",
    en: "Turn an image into Base64 you can embed in HTML, CSS or Markdown"
  },
  keywords: {
    tr: [
      "resim base64",
      "data uri",
      "base64 çevir",
      "resmi koda çevir"
    ],
    en: [
      "image to base64",
      "data uri",
      "base64 encode image",
      "embed image in css"
    ]
  },
  howItWorks: {
    tr: "Resim, ayrı bir dosya gerektirmeden doğrudan koda gömülebilen bir data URI'ye çevrilir. Hazır HTML <img>, CSS arka plan ve Markdown kalıpları ya da yalnızca Base64 metni arasından seçip kopyalayabilirsin. Base64 dosyadan yaklaşık üçte bir büyük olduğu için küçük ikonlar, e-posta şablonları ve tek dosyalık sayfalar için idealdir.",
    en: "The image becomes a data URI you can embed straight into code with no separate file. Choose between ready HTML <img>, CSS background and Markdown snippets or the bare Base64 text, and copy. Base64 is about a third larger than the file, so it suits small icons, email templates and single-file pages."
  },
  io: {
    accepts: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/svg+xml",
      "image/avif",
      "image/x-icon",
      "image/bmp"
    ],
    produces: [],
    multiple: false
  },
  chainable: false
});
