import { defineTool } from "@/core/define";

export default defineTool({
  id: "app-icon-generator",
  category: "image",
  icon: "phone",
  slug: {
    tr: "uygulama-ikonu-olustur",
    en: "app-icon-generator"
  },
  name: {
    tr: "Uygulama ikonu oluştur",
    en: "App icon generator"
  },
  summary: {
    tr: "iOS ve Android için bütün ikon boyutları tek seferde",
    en: "Every icon size for iOS and Android in one go"
  },
  keywords: {
    tr: [
      "uygulama ikonu",
      "ios ikon boyutları",
      "android ikon",
      "app store ikon",
      "play store ikon"
    ],
    en: [
      "app icon generator",
      "ios icon sizes",
      "android icon sizes",
      "app store icon",
      "play store icon"
    ]
  },
  howItWorks: {
    tr: "1024 piksellik bir görsel bırak; App Store için 1024, iPhone, iPad, Ayarlar ve bildirimler için gereken iOS boyutları ile Play Store için 512 ve mdpi'den xxxhdpi'ye Android boyutları üretilir. iOS ikonları kare ve opak yapılır, çünkü köşeleri sistem kendisi yuvarlar ve saydamlık kabul edilmez. Android ikonlarına seçtiğin köşe yuvarlaklığı uygulanır. Dosya adları platform, kullanım yeri ve boyutu içerir.",
    en: "Drop a 1024 px image and get 1024 for the App Store, the iOS sizes for iPhone, iPad, Settings and notifications, plus 512 for the Play Store and Android sizes from mdpi to xxxhdpi. iOS icons are made square and opaque, because the system rounds the corners and rejects transparency. Android icons get the corner radius you choose. File names include platform, usage and size."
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
    multiple: false
  },
  chainable: true,
  worker: true
});
