import { defineTool } from "@/core/define";

export default defineTool({
  id: "screenshot-studio",
  category: "image",
  icon: "studio",
  slug: {
    tr: "ekran-goruntusu-guzellestir",
    en: "screenshot-beautifier"
  },
  name: {
    tr: "Ekran görüntüsü stüdyosu",
    en: "Screenshot studio"
  },
  summary: {
    tr: "Ekran görüntüsünü renkli arka plan, gölge ve çerçeveyle paylaşıma hazırla",
    en: "Make screenshots share-ready with a backdrop, shadow and frame"
  },
  keywords: {
    tr: [
      "ekran görüntüsü güzelleştir",
      "screenshot arka plan",
      "ekran görüntüsü çerçeve",
      "tweet görseli"
    ],
    en: [
      "screenshot beautifier",
      "screenshot background",
      "pretty screenshot",
      "screenshot frame"
    ]
  },
  howItWorks: {
    tr: "Düz bir ekran görüntüsünü sosyal medya, blog ve sunumlara yakışan bir görsele çevirir: yuvarlatılmış köşeler, yumuşak gölge ve renkli arka plan. İstersen tarayıcı, macOS ya da Windows penceresi, telefon veya dizüstü çerçevesi ekleyebilirsin; adres çubuğu ve pencere başlığı yazılabilir. Arka planı hazır yumuşak geçişlerden birini, düz bir rengi ya da saydam seçebilirsin; kenar boşluğu, gölge ve tema (açık/koyu) ayarlanabilir. Sonuç PNG'dir ve birden çok ekran görüntüsü aynı ayarlarla tek seferde işlenir.",
    en: "Turns a plain screenshot into an image fit for social media, blogs and slides: rounded corners, a soft shadow and a colourful backdrop. Optionally add a browser, macOS or Windows window, or a phone or laptop frame; the address bar and window title are editable. Pick one of the ready gradients, a plain colour or transparency for the background; padding, shadow and light/dark theme are adjustable. The result is a PNG, and several screenshots can be done at once with the same settings."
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
