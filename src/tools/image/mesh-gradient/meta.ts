import { defineTool } from "@/core/define";

export default defineTool({
  id: "mesh-gradient",
  category: "image",
  icon: "mesh",
  slug: {
    tr: "mesh-gradyan",
    en: "mesh-gradient-generator"
  },
  name: {
    tr: "Mesh gradyan oluştur",
    en: "Mesh gradient generator"
  },
  summary: {
    tr: "Yumuşak, akışkan renk bulutlarıyla modern arka planlar üret",
    en: "Make modern backgrounds of soft, flowing colour clouds"
  },
  keywords: {
    tr: [
      "mesh gradient",
      "akışkan arka plan",
      "renk bulutu",
      "modern arka plan"
    ],
    en: [
      "mesh gradient",
      "fluid background",
      "aurora background",
      "blurry gradient"
    ]
  },
  howItWorks: {
    tr: "Seçtiğin renkler, rastgele yerleşen yumuşak ışık lekeleri olarak üst üste harmanlanır; 'Karıştır' her basışta yeni bir yerleşim dener. Yumuşaklık lekelerin büyüklüğünü, gren ise baskı hissi veren ince dokuyu ayarlar. Aynı tohum her zaman aynı sonucu verir, yani beğendiğin düzeni istediğin ölçüde yeniden indirebilirsin.",
    en: "Your colours are blended as soft light blobs placed at random; 'Shuffle' tries a new layout each time. Softness sets the blob size and grain adds a fine printed texture. The same seed always gives the same result, so you can re-download a layout you like at any size."
  },
  io: {
    accepts: [],
    produces: [
      "image/png",
      "image/jpeg",
      "image/webp"
    ]
  },
  chainable: false
});
