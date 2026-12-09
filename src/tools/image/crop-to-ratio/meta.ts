import { defineTool } from "@/core/define";

export default defineTool({
  id: "crop-to-ratio",
  category: "image",
  icon: "ratio",
  slug: {
    tr: "orana-gore-kirp",
    en: "crop-to-aspect-ratio"
  },
  name: {
    tr: "Orana göre toplu kırp",
    en: "Batch crop to ratio"
  },
  summary: {
    tr: "Bütün resimleri tek seferde kare, 4:5, 9:16 ya da 16:9'a kırp",
    en: "Crop every image to square, 4:5, 9:16 or 16:9 in one go"
  },
  keywords: {
    tr: [
      "kare yap",
      "instagram boyutu",
      "4:5 kırp",
      "toplu kırp",
      "hikaye boyutu"
    ],
    en: [
      "crop to square",
      "instagram size",
      "aspect ratio crop",
      "batch crop",
      "story size"
    ]
  },
  howItWorks: {
    tr: "Her resimden seçtiğin orandaki en büyük alan kesilir; resim büyütülmez, sadece fazlalık atılır. 'Hangi kısım kalsın' ayarı kesimin ortadan mı, üstten mi yoksa yanlardan mı yapılacağını belirler; portrelerde 'Üst' genellikle yüzü korur. Sosyal medya için onlarca fotoğrafı aynı biçime getirmenin en hızlı yolu.",
    en: "The largest area of the chosen ratio is cut from each image; nothing is enlarged, only the excess is dropped. 'Which part stays' decides whether the cut is centred, from the top or from a side; for portraits 'Top' usually keeps the face. The fastest way to bring dozens of photos to one social media shape."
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
      "image/*"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});
