import { defineTool } from "@/core/define";

export default defineTool({
  id: "dtmf-generator",
  category: "media",
  icon: "meDtmf",
  slug: {
    tr: "tuslu-telefon-sesi",
    en: "dtmf-tone-generator"
  },
  name: {
    tr: "Tuşlu telefon sesi (DTMF)",
    en: "DTMF tone generator"
  },
  summary: {
    tr: "Numaraların tuş seslerini çal ya da indir",
    en: "Play or download keypad tones for a number"
  },
  keywords: {
    tr: [
      "tuş sesi",
      "telefon tonu",
      "dtmf"
    ],
    en: [
      "dtmf tones",
      "phone keypad sounds",
      "touch tone"
    ]
  },
  howItWorks: {
    tr: "Numarayı yaz ya da tuş takımına bas; her tuş iki frekansın birleşimiyle çalınır. Ton ve ara süresini ayarlayıp WAV olarak indirebilirsin. Telefon sistemlerini test etmek için.",
    en: "Type a number or press the keypad; each key plays its two-frequency tone. Adjust tone and gap length and download as WAV. For testing phone systems."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
