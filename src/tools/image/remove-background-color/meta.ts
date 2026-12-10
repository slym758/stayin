import { defineTool } from "@/core/define";

export default defineTool({
  id: "remove-background-color",
  category: "image",
  icon: "bucket",
  slug: {
    tr: "arka-plan-rengini-sil",
    en: "remove-background-color"
  },
  name: {
    tr: "Düz arka planı kaldır",
    en: "Remove solid background"
  },
  summary: {
    tr: "Tek renkli arka planı silip saydam PNG elde et",
    en: "Remove a single-colour background and get a transparent PNG"
  },
  keywords: {
    tr: [
      "arka plan sil",
      "arka planı kaldır",
      "saydam yap",
      "dekupe",
      "renk sil"
    ],
    en: [
      "remove background",
      "transparent background",
      "remove color from image",
      "cut out"
    ]
  },
  howItWorks: {
    tr: "Arka plan rengi resmin kenarlarından otomatik bulunur (istersen kendin seçebilirsin) ve o renk saydam yapılır. 'Yalnızca kenara bağlı alanı sil' açıkken silme kenardan içeri doğru yayılır; konunun içindeki aynı renk (ör. beyaz gömlek) korunur. Tolerans benzer tonları da kapsar, kenar yumuşaklığı tırtıklı kenarları önler, 'Boş kenarları kırp' sonucu konuya sığdırır. Düz zeminli ürün fotoğrafları, logolar ve ekran görüntüleri için idealdir; karmaşık fotoğraflar için tasarlanmamıştır.",
    en: "The background colour is detected from the image's edges (or pick it yourself) and made transparent. With 'Only remove area touching the edges' on, removal spreads inward from the border, so the same colour inside the subject (a white shirt) stays. Tolerance covers similar shades, edge softness avoids jagged edges and 'Trim empty edges' fits the result to the subject. Ideal for plain-background product shots, logos and screenshots; not designed for busy photos."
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
      "image/png"
    ],
    multiple: true
  },
  chainable: true,
  worker: true,
  featured: true
});
