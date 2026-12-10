import { defineTool } from "@/core/define";

export default defineTool({
  id: "webcam-photo",
  category: "image",
  icon: "webcam",
  slug: {
    tr: "kamera-ile-fotograf-cek",
    en: "webcam-photo"
  },
  name: {
    tr: "Kamerayla fotoğraf çek",
    en: "Webcam photo"
  },
  summary: {
    tr: "Bilgisayar ya da telefon kamerasıyla fotoğraf çek, düzenleme araçlarına gönder",
    en: "Take photos with your computer or phone camera and send them on"
  },
  keywords: {
    tr: [
      "kamera fotoğraf",
      "webcam fotoğraf çek",
      "online kamera",
      "selfie çek"
    ],
    en: [
      "webcam photo",
      "take photo online",
      "camera capture",
      "webcam snapshot"
    ]
  },
  howItWorks: {
    tr: "Kamerayı aç, istersen zamanlayıcı (3, 5, 10 saniye) kur ve çek. Birden fazla kamera varsa aralarında geçiş yapabilir, ayna görüntüsünü açıp kapatabilirsin. Çektiğin fotoğrafları indirebilir ya da tek tıkla kırpma, filtre, arka plan kaldırma gibi başka araçlara gönderebilirsin. Görüntü yalnızca bu sekmede işlenir; hiçbir kare kaydedilmez ya da gönderilmez.",
    en: "Turn on the camera, optionally set a timer (3, 5, 10 seconds) and shoot. Switch between cameras if you have several and toggle the mirror image. Download your photos or send them in one click to other tools like crop, filters or background removal. The picture is processed only in this tab; no frame is stored or sent."
  },
  io: {
    accepts: [],
    produces: [
      "image/jpeg",
      "image/png"
    ]
  },
  chainable: false
});
