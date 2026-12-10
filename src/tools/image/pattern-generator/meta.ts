import { defineTool } from "@/core/define";

export default defineTool({
  id: "pattern-generator",
  category: "image",
  icon: "pattern",
  slug: {
    tr: "desen-olustur",
    en: "pattern-generator"
  },
  name: {
    tr: "Desen oluştur",
    en: "Pattern generator"
  },
  summary: {
    tr: "Nokta, çizgi, dama, dalga gibi kesintisiz desenler üret",
    en: "Make seamless dots, stripes, checks, waves and more"
  },
  keywords: {
    tr: [
      "desen oluştur",
      "arka plan deseni",
      "kesintisiz desen",
      "puantiye",
      "çizgili desen"
    ],
    en: [
      "pattern generator",
      "seamless pattern",
      "background pattern",
      "polka dots",
      "stripes"
    ]
  },
  howItWorks: {
    tr: "On desen türünden birini seç; ölçek, çizgi kalınlığı, desen ve zemin rengini ayarla. Desen kenarları birbirine kusursuz uyan bir SVG karodan üretilir, bu yüzden istediğin büyüklükte keskin kalır. Resmi PNG/JPG/WebP olarak indir, SVG karoyu al ya da hazır CSS kodunu kopyala.",
    en: "Pick one of ten pattern types and set the scale, line weight, pattern and background colours. The pattern comes from an SVG tile whose edges meet seamlessly, so it stays sharp at any size. Download the image as PNG/JPG/WebP, grab the SVG tile or copy the ready CSS."
  },
  io: {
    accepts: [],
    produces: [
      "image/png",
      "image/jpeg",
      "image/webp"
    ]
  },
  chainable: false
});
