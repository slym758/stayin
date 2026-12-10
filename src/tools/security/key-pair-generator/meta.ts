import { defineTool } from "@/core/define";

export default defineTool({
  id: "key-pair-generator",
  category: "security",
  icon: "keySquare",
  slug: {
    tr: "anahtar-cifti-uret",
    en: "key-pair-generator"
  },
  name: {
    tr: "SSH ve anahtar çifti üretici",
    en: "SSH & key pair generator"
  },
  summary: {
    tr: "Ed25519, ECDSA ve RSA anahtarları; PEM, JWK ve OpenSSH biçimi",
    en: "Ed25519, ECDSA and RSA keys as PEM, JWK and OpenSSH"
  },
  keywords: {
    tr: [
      "ssh anahtarı oluştur",
      "rsa anahtar",
      "public private key"
    ],
    en: [
      "ssh key generator",
      "rsa key pair",
      "ed25519 key"
    ]
  },
  howItWorks: {
    tr: "Algoritmayı seç; açık ve özel anahtar tarayıcının Web Crypto motoruyla bu cihazda üretilir. İmza anahtarları için GitHub'a ya da authorized_keys dosyasına eklenebilen OpenSSH açık anahtarı ve SHA256 parmak izi de verilir. Anahtarları PEM ya da JWK olarak kopyalayıp indirebilirsin.",
    en: "Pick an algorithm and the public and private keys are generated on this device by Web Crypto. Signing keys also get an OpenSSH public key for GitHub or authorized_keys, with its SHA256 fingerprint. Copy or download keys as PEM or JWK."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
