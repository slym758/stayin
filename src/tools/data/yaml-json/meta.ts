import { defineTool } from "@/core/define";

export default defineTool({
  id: "yaml-json",
  category: "data",
  icon: "fileJson",
  slug: {
    tr: "yaml-json-cevir",
    en: "yaml-to-json"
  },
  name: {
    tr: "YAML ⇄ JSON",
    en: "YAML ⇄ JSON"
  },
  summary: {
    tr: "YAML ile JSON arasında iki yönlü çeviri",
    en: "Convert between YAML and JSON both ways"
  },
  keywords: {
    tr: [
      "yaml json",
      "yaml çevir",
      "json yaml"
    ],
    en: [
      "yaml to json",
      "json to yaml",
      "yaml converter"
    ]
  },
  howItWorks: {
    tr: "YAML 1.2 kurallarıyla okunur (yorumlar, çapalar, çok belgeli dosyalar dahil) ve JSON'a çevrilir; ters yönde JSON okunaklı YAML'e dönüşür. Söz dizimi hatalarında satır ve sütun gösterilir. Kubernetes, Docker Compose ve GitHub Actions dosyaları için.",
    en: "YAML is read by the 1.2 rules (comments, anchors and multi-document files included) and turned into JSON; in reverse JSON becomes readable YAML. Syntax errors show the line and column. For Kubernetes, Docker Compose and GitHub Actions files."
  },
  io: {
    accepts: [
      "application/yaml",
      "text/yaml",
      "application/json",
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true,
  featured: true
});
