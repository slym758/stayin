import { defineTool } from "@/core/define";

export default defineTool({
  id: "redact-image",
  category: "image",
  icon: "eraser",
  slug: {
    tr: "resimde-alan-gizle",
    en: "redact-image"
  },
  name: {
    tr: "Resimde bilgi gizle",
    en: "Redact image"
  },
  summary: {
    tr: "Ekran görüntüsündeki kişisel bilgileri siyah kutu, piksel ya da bulanıklıkla kapat",
    en: "Hide personal details in screenshots with black boxes, pixels or blur"
  },
  keywords: {
    tr: [
      "bilgi gizle",
      "sansürle",
      "karart",
      "ekran görüntüsü gizle",
      "plaka gizle",
      "yüz gizle"
    ],
    en: [
      "redact image",
      "censor screenshot",
      "black out text",
      "hide personal info",
      "blur license plate"
    ]
  },
  howItWorks: {
    tr: "Resmin üzerinde gizlemek istediğin her alanın üstünden sürükleyerek kutu çiz: e-posta adresleri, telefon numaraları, IBAN'lar, plakalar, yüzler. Yanlış çizdiğin kutuyu × ile kaldırabilirsin. Üç yöntem var: siyah (ya da istediğin renkte) kutu, piksellendirme ve bulanıklık. Kesin gizlilik için siyah kutu kullan, çünkü zayıf piksellendirme ve bulanıklık bazen kısmen geri çözülebilir. Resim cihazından hiç çıkmaz; gizlemek istediğin bilgiyi bir sunucuya göndermiş olmazsın.",
    en: "Drag over every area you want to hide to draw a box: email addresses, phone numbers, bank details, licence plates, faces. Remove a wrong box with ×. There are three methods: a black (or any colour) box, pixelation and blur. Use the black box for real privacy, because weak pixelation and blur can sometimes be partly reversed. The image never leaves your device, so the very data you want to hide is never sent to a server."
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
  worker: true,
  featured: true
});
