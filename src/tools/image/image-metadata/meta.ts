import { defineTool } from "@/core/define";

export default defineTool({
  id: "image-metadata",
  category: "image",
  icon: "exif",
  slug: {
    tr: "exif-goruntule",
    en: "image-metadata-viewer"
  },
  name: {
    tr: "EXIF ve konum bilgisini gör",
    en: "Image metadata viewer"
  },
  summary: {
    tr: "Fotoğrafın kamerasını, çekim ayarlarını, tarihini ve GPS konumunu gör",
    en: "See a photo's camera, settings, date and GPS location"
  },
  keywords: {
    tr: [
      "exif görüntüle",
      "fotoğraf bilgisi",
      "resim nerede çekildi",
      "gps konum",
      "meta veri oku"
    ],
    en: [
      "exif viewer",
      "photo metadata",
      "where was this photo taken",
      "gps from photo",
      "read metadata"
    ]
  },
  howItWorks: {
    tr: "Fotoğrafın içine gömülü bilgileri okur: kamera markası ve modeli, lens, pozlama, diyafram, ISO, odak uzaklığı, çekim tarihi ve varsa GPS konumu. Konum varsa seni uyarır ve tek tıkla silebileceğin aracı gösterir. Bütün ham alanları da görebilir, JSON olarak indirebilirsin. JPG, PNG, WebP, HEIC ve TIFF okunur. Fotoğraf hiçbir yere yüklenmez; konumunu kimseye göstermeden kontrol etmiş olursun.",
    en: "Reads the data embedded in a photo: camera make and model, lens, exposure, aperture, ISO, focal length, date taken and GPS location if present. If there is a location it warns you and points to the tool that removes it in one click. You can also see every raw field and download them as JSON. Reads JPG, PNG, WebP, HEIC and TIFF. The photo is never uploaded, so you check its location without showing it to anyone."
  },
  io: {
    accepts: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/heic",
      "image/heif",
      "image/tiff",
      "image/avif"
    ],
    produces: [],
    multiple: false
  },
  chainable: false
});
