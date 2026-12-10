import { defineTool } from "@/core/define";

export default defineTool({
  id: "frequency-sweep",
  category: "media",
  icon: "meSweep",
  slug: {
    tr: "frekans-taramasi",
    en: "frequency-sweep"
  },
  name: {
    tr: "Frekans taraması",
    en: "Frequency sweep"
  },
  summary: {
    tr: "Alçaktan yükseğe kayan test sesi",
    en: "A test tone gliding from low to high"
  },
  keywords: {
    tr: [
      "sweep ses",
      "hoparlör testi",
      "bas testi"
    ],
    en: [
      "frequency sweep",
      "speaker test",
      "sine sweep"
    ]
  },
  howItWorks: {
    tr: "Başlangıç ve bitiş frekansını, süreyi ve ölçeği seç; ton bu aralıkta kayar. Hoparlör ve kulaklıkların hangi frekansları verebildiğini, odadaki tınlamaları duymak için.",
    en: "Choose start and end frequency, length and scale and the tone glides across the range. Hear which frequencies your speakers and headphones can reproduce and spot room resonances."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
