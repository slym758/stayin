import type { CategoryMeta } from "./types";

/** Order here is the order in the sidebar and on the home page. */
export const categories: CategoryMeta[] = [
  { id: "image", icon: "image", slug: { tr: "resim", en: "image" }, name: { tr: "Resim", en: "Images" }, description: { tr: "Resimleri düzenle, sıkıştır, dönüştür.", en: "Edit, compress and convert images." } },
  { id: "pdf", icon: "pdf", slug: { tr: "pdf", en: "pdf" }, name: { tr: "PDF", en: "PDF" }, description: { tr: "Birleştir, böl, imzala, dönüştür.", en: "Merge, split, sign and convert." } },
  { id: "ai", icon: "sparkles", slug: { tr: "yapay-zeka", en: "ai" }, name: { tr: "Yapay zekâ", en: "AI" }, description: { tr: "Cihazında çalışan modellerle arka plan silme, OCR ve fazlası.", en: "Background removal, OCR and more with on-device models." } },
  { id: "data", icon: "table", slug: { tr: "veri", en: "data" }, name: { tr: "Veri", en: "Data" }, description: { tr: "CSV ve JSON'u incele, temizle, dönüştür.", en: "Explore, clean and convert CSV and JSON." } },
  { id: "developer", icon: "code", slug: { tr: "gelistirici", en: "developer" }, name: { tr: "Geliştirici", en: "Developer" }, description: { tr: "Biçimlendiriciler, kodlayıcılar, üreticiler.", en: "Formatters, encoders and generators." } },
  { id: "text", icon: "type", slug: { tr: "metin", en: "text" }, name: { tr: "Metin", en: "Text" }, description: { tr: "Yaz, say, temizle, dönüştür.", en: "Write, count, clean and transform text." } },
  { id: "design", icon: "palette", slug: { tr: "tasarim", en: "design" }, name: { tr: "Tasarım", en: "Design" }, description: { tr: "Renk, gradyan, CSS ve tipografi.", en: "Color, gradients, CSS and type." } },
  { id: "media", icon: "film", slug: { tr: "medya", en: "media" }, name: { tr: "Medya", en: "Media" }, description: { tr: "Ses ve video kırp, dönüştür.", en: "Trim and convert audio and video." } },
  { id: "files", icon: "folder", slug: { tr: "dosyalar", en: "files" }, name: { tr: "Dosyalar", en: "Files" }, description: { tr: "ZIP, inceleme ve toplu işlemler.", en: "ZIP, inspection and batch work." } },
  { id: "utilities", icon: "calculator", slug: { tr: "hesaplayicilar", en: "utilities" }, name: { tr: "Hesaplayıcılar", en: "Utilities" }, description: { tr: "Birim çeviriciler ve günlük hesaplar.", en: "Unit converters and everyday calculators." } },
  { id: "business", icon: "briefcase", slug: { tr: "is", en: "business" }, name: { tr: "İş", en: "Business" }, description: { tr: "Fatura, makbuz ve teklif.", en: "Invoices, receipts and quotes." } },
  { id: "social", icon: "share", slug: { tr: "sosyal-medya", en: "social" }, name: { tr: "Sosyal medya", en: "Social" }, description: { tr: "Gönderi görselleri ve karakter sınırları.", en: "Post images and character limits." } },
  { id: "security", icon: "shield", slug: { tr: "guvenlik", en: "security" }, name: { tr: "Güvenlik", en: "Security" }, description: { tr: "Şifre, hash ve gizlilik araçları.", en: "Passwords, hashes and privacy tools." } },
];

export function getCategory(id: string): CategoryMeta | undefined {
  return categories.find((c) => c.id === id);
}
