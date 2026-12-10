import { defineTool } from "@/core/define";

export default defineTool({
  id: "metronome",
  category: "media",
  icon: "meMetronome",
  slug: {
    tr: "metronom",
    en: "online-metronome"
  },
  name: {
    tr: "Metronom",
    en: "Metronome"
  },
  summary: {
    tr: "Vurgulu ölçü ve dokunarak tempo bulma",
    en: "Accented beats and tap tempo"
  },
  keywords: {
    tr: [
      "online metronom",
      "tempo",
      "bpm"
    ],
    en: [
      "online metronome",
      "bpm",
      "tap tempo"
    ]
  },
  howItWorks: {
    tr: "Tempoyu 30–240 BPM arasında ve ölçüyü seç; ilk vuruş farklı tonla vurgulanır. Tempoya dokun düğmesine birkaç kez basarak bir şarkının temposunu bulabilirsin. Vuruşlar ses saatiyle zamanlanır, kaymaz.",
    en: "Choose 30–240 BPM and a time signature; the first beat is accented. Tap the tempo button a few times to find a song's tempo. Beats are scheduled on the audio clock so they do not drift."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
