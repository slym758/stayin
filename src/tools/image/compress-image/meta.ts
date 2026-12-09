import { defineTool } from "@/core/define";

export default defineTool({
  id: "compress-image",
  category: "image",
  icon: "minimize",
  slug: { tr: "resim-sikistir", en: "compress-image" },
  name: { tr: "Resim sıkıştır", en: "Compress image" },
  summary: {
    tr: "JPG, PNG ve WebP resimleri kaliteyi seçerek küçült",
    en: "Make JPG, PNG and WebP images smaller at the quality you pick",
  },
  keywords: {
    tr: ["küçült", "boyut azalt", "optimize", "jpg", "png", "webp", "fotoğraf"],
    en: ["reduce size", "shrink", "optimize", "jpg", "png", "webp", "photo"],
  },
  howItWorks: {
    tr: "Resim bu tarayıcıda açılır, bir tuvale çizilir ve seçtiğin kaliteyle yeniden kodlanır. İşlem arka planda ayrı bir iş parçacığında çalışır, sayfa donmaz. Dosya hiçbir sunucuya gitmez.",
    en: "The image is opened in this browser, drawn onto a canvas and re-encoded at the quality you pick. The work runs on a background thread so the page never freezes. The file never goes to a server.",
  },
  io: { accepts: ["image/jpeg", "image/png", "image/webp"], produces: ["image/*"], multiple: true },
  chainable: true,
  worker: true,
  featured: true,
});
