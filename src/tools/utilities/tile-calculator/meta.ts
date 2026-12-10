import { defineTool } from "@/core/define";

export default defineTool({
  id: "tile-calculator",
  category: "utilities",
  icon: "hmTile",
  slug: {
    tr: "fayans-hesaplama",
    en: "tile-calculator"
  },
  name: {
    tr: "Fayans / seramik hesaplayıcı",
    en: "Tile calculator"
  },
  summary: {
    tr: "Alan ve fayans ölçüsünden adet ve kutu sayısı",
    en: "Tiles and boxes from area and tile size"
  },
  keywords: {
    tr: [
      "kaç fayans gerekir",
      "seramik hesaplama",
      "fayans metrekare"
    ],
    en: [
      "tile calculator",
      "how many tiles",
      "floor tile estimate"
    ]
  },
  howItWorks: {
    tr: "Döşenecek alanı, fayansın enini ve boyunu, derz aralığını, fire payını ve kutudaki adedi gir; gereken fayans sayısı, kutu sayısı ve satın alınacak toplam alan hesaplanır.",
    en: "Enter the area, tile width and length, grout gap, waste allowance and tiles per box to get how many tiles and boxes you need and the total area you'll buy."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
