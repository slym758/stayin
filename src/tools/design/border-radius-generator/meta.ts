import { defineTool } from "@/core/define";

export default defineTool({
  id: "border-radius-generator",
  category: "design",
  icon: "dsRadius",
  slug: {
    tr: "css-kose-yuvarlama",
    en: "border-radius-generator"
  },
  name: {
    tr: "Köşe yuvarlama (border-radius)",
    en: "Border radius generator"
  },
  summary: {
    tr: "Dört köşeyi ayrı ayrı yuvarla, px ya da yüzde",
    en: "Round each corner separately, in px or percent"
  },
  keywords: {
    tr: [
      "border radius",
      "yuvarlak köşe",
      "css köşe"
    ],
    en: [
      "border radius css",
      "rounded corners",
      "corner radius"
    ]
  },
  howItWorks: {
    tr: "Bütün köşeleri birlikte ya da sol üst, sağ üst, sağ alt, sol alt köşeyi ayrı ayrı ayarla. px ya da % birimi seç; kare, geniş ve uzun kutuda önizle. Aynı değerler tek değere kısaltılır.",
    en: "Set all corners together or each of top left, top right, bottom right and bottom left. Pick px or %, preview on square, wide and tall boxes. Equal values collapse to one."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
