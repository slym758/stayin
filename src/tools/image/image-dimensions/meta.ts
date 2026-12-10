import { defineTool } from "@/core/define";

export default defineTool({
  id: "image-dimensions",
  category: "image",
  icon: "ruler",
  slug: {
    tr: "resim-boyutu-ogren",
    en: "image-dimensions"
  },
  name: {
    tr: "Resim ölçüsünü öğren",
    en: "Image dimensions"
  },
  summary: {
    tr: "Bir ya da yüzlerce resmin piksel ölçüsünü, oranını ve boyutunu listele",
    en: "List pixel size, ratio and file size of one or hundreds of images"
  },
  keywords: {
    tr: [
      "resim boyutu",
      "kaç piksel",
      "resim çözünürlüğü",
      "en boy oranı",
      "megapiksel"
    ],
    en: [
      "image size",
      "how many pixels",
      "image resolution",
      "aspect ratio",
      "megapixels"
    ]
  },
  howItWorks: {
    tr: "Bıraktığın her resmin genişliği, yüksekliği, en-boy oranı (16:9 gibi), yönü, megapikseli ve dosya boyutu bir tabloda listelenir. Yüzlerce dosya bırakabilirsin; tablo CSV olarak indirilebilir. Bir sitenin istediği ölçüye uyup uymadığını yüklemeden önce kontrol etmek için idealdir.",
    en: "Every image you drop is listed in a table with width, height, aspect ratio (like 16:9), orientation, megapixels and file size. Drop hundreds of files; the table downloads as CSV. Ideal for checking whether images meet a site's size rules before uploading."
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
    produces: [],
    multiple: true
  },
  chainable: false
});
