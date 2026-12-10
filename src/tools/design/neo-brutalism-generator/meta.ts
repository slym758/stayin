import { defineTool } from "@/core/define";

export default defineTool({
  id: "neo-brutalism-generator",
  category: "design",
  icon: "dsBrutal",
  slug: {
    tr: "neo-brutalizm-css",
    en: "neo-brutalism-generator"
  },
  name: {
    tr: "Neo-brütalist kart ve buton",
    en: "Neo-brutalism generator"
  },
  summary: {
    tr: "Kalın kenar, sert gölge, düz renkli öğeler",
    en: "Thick borders, hard shadows, flat colours"
  },
  keywords: {
    tr: [
      "brütalist tasarım",
      "sert gölge css",
      "kalın kenarlık"
    ],
    en: [
      "neo brutalism css",
      "brutalist ui",
      "hard shadow"
    ]
  },
  howItWorks: {
    tr: "Kart rengini, kenar kalınlığını ve sert gölgenin yönünü ayarla; basınca gölgesi kısalan bir buton da önizlenir. Kod :active durumunu içerir.",
    en: "Set the card colour, border width and the direction of the hard shadow; a button whose shadow shrinks when pressed is previewed too. The code includes the :active state."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
