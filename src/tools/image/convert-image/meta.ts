import { defineTool } from "@/core/define";

export default defineTool({
  id: "convert-image",
  category: "image",
  icon: "convert",
  slug: { tr: "resim-donustur", en: "convert-image" },
  name: { tr: "Resim dönüştür", en: "Convert image" },
  summary: { tr: "PNG, JPG, WebP, GIF ve BMP arasında dönüştür", en: "Convert between PNG, JPG, WebP, GIF and BMP" },
  keywords: {
    tr: ["png jpg", "jpg png", "webp jpg", "webp png", "format değiştir", "uzantı değiştir", "heic"],
    en: ["png to jpg", "jpg to png", "webp to jpg", "webp to png", "change format", "image converter"],
  },
  howItWorks: {
    tr: "Resim tarayıcının kendi kod çözücüsüyle açılır ve seçtiğin biçimde yeniden kaydedilir. Saydam bir resmi JPG'ye çevirirken arka plan beyaz yapılır, çünkü JPG saydamlığı desteklemez.",
    en: "The image is opened with the browser's own decoder and saved again in the format you pick. When a transparent image becomes a JPG the background turns white, because JPG has no transparency.",
  },
  io: { accepts: ["image/jpeg", "image/png", "image/webp", "image/gif", "image/bmp", "image/avif"], produces: ["image/*"], multiple: true },
  chainable: true,
  worker: true,
  featured: true,
});
