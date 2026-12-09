import { defineTool } from "@/core/define";

export default defineTool({
  id: "pixelate-area",
  category: "image",
  icon: "grid2",
  slug: {
    tr: "resimde-alan-pikselle",
    en: "pixelate-part-of-image"
  },
  name: {
    tr: "Resmin bir kısmını piksellendir",
    en: "Pixelate part of an image"
  },
  summary: {
    tr: "Yüzleri, plakaları ya da yazıları seçip mozaikle",
    en: "Select faces, plates or text and mosaic them"
  },
  keywords: {
    tr: [
      "yüz bulanıklaştır",
      "mozaik",
      "piksel sansür",
      "plaka bulanıklaştır"
    ],
    en: [
      "pixelate face",
      "mosaic part of image",
      "pixel censor",
      "blur part of image"
    ]
  },
  howItWorks: {
    tr: "Mozaiklemek istediğin alanları sürükleyerek seç; seçilen alanlar iri piksel bloklarına dönüşür, resmin geri kalanı olduğu gibi kalır. Blok boyutu 'Güç' ile ayarlanır; okunamaz olması için yüksek tut. Aynı araçta bulanıklık ve siyah kutu yöntemlerine de geçebilirsin.",
    en: "Drag to select the areas you want mosaicked; they turn into large pixel blocks while the rest of the image stays as it was. 'Strength' sets the block size; keep it high so the content can't be read. You can switch to blur or black box in the same tool."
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
