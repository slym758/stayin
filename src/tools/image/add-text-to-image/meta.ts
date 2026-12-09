import { defineTool } from "@/core/define";

export default defineTool({
  id: "add-text-to-image",
  category: "image",
  icon: "type",
  slug: {
    tr: "resme-yazi-ekle",
    en: "add-text-to-image"
  },
  name: {
    tr: "Resme yazı ekle",
    en: "Add text to image"
  },
  summary: {
    tr: "Fotoğrafa istediğin yere, yazı tipinde ve renkte yazı yaz",
    en: "Write text on a photo in any place, font and colour"
  },
  keywords: {
    tr: [
      "resme yazı ekle",
      "fotoğrafa yazı yaz",
      "resim üzerine yazı",
      "görsele metin"
    ],
    en: [
      "add text to image",
      "write on photo",
      "text on picture",
      "image text editor"
    ]
  },
  howItWorks: {
    tr: "Yazını gir, 3×3 konum ızgarasından yerini seç; boyut resmin genişliğine göre yüzde olarak ayarlanır, böylece küçük ve büyük resimlerde aynı oranda görünür. Beş yazı tipi stili, kalınlık, renk ve gölge, kontur ya da arka plan kutusu efektleri var; kutu, karmaşık fotoğraflarda bile yazıyı okunur tutar. Uzun yazılar otomatik olarak satırlara bölünür, Enter ile kendin de satır atlayabilirsin.",
    en: "Type your text and pick its spot on the 3×3 grid; size is a percentage of the image width, so it looks the same on small and large images. There are five font styles, bold, colour, and shadow, outline or background box effects; the box keeps text readable even on busy photos. Long text wraps automatically, and Enter adds your own line breaks."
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
