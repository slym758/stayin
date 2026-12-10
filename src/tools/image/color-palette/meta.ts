import { defineTool } from "@/core/define";

export default defineTool({
  id: "color-palette",
  category: "image",
  icon: "palette",
  slug: {
    tr: "resimden-renk-paleti",
    en: "image-color-palette"
  },
  name: {
    tr: "Resimden renk paleti çıkar",
    en: "Extract colour palette"
  },
  summary: {
    tr: "Fotoğrafın baskın renklerini HEX, RGB ve HSL olarak çıkar",
    en: "Pull the dominant colours of a photo as HEX, RGB and HSL"
  },
  keywords: {
    tr: [
      "renk paleti",
      "resimden renk",
      "baskın renkler",
      "hex kodu bul",
      "renk çıkar"
    ],
    en: [
      "color palette from image",
      "dominant colors",
      "extract colors",
      "image to hex",
      "palette generator"
    ]
  },
  howItWorks: {
    tr: "Resimdeki pikseller k-ortalamalar yöntemiyle gruplanır ve en çok yer kaplayan 2 ile 12 arasında renk, ne kadar yer kapladıklarıyla birlikte gösterilir. Her rengi HEX, RGB ya da HSL olarak tek tıkla kopyalayabilirsin. Paleti PNG resim, CSS değişkenleri ya da JSON olarak indir; marka renkleri, sunum ve web tasarımı için hızlı bir başlangıç.",
    en: "The image's pixels are grouped with k-means and the 2 to 12 colours that cover the most area are shown with their share. Copy any colour as HEX, RGB or HSL in one click. Download the palette as a PNG, CSS variables or JSON, a quick start for brand colours, slides and web design."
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
    multiple: false
  },
  chainable: false,
  featured: true
});
