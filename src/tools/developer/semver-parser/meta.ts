import { defineTool } from "@/core/define";

export default defineTool({
  id: "semver-parser",
  category: "developer",
  icon: "tag",
  slug: {
    tr: "semver-ayristir",
    en: "semver-parser"
  },
  name: {
    tr: "SemVer ayrıştırıcı",
    en: "SemVer parser"
  },
  summary: {
    tr: "Sürüm numarasını major, minor, patch ve ön sürüm parçalarına ayır",
    en: "Split a version into major, minor, patch and pre-release"
  },
  keywords: {
    tr: [
      "semver",
      "sürüm numarası",
      "versiyon kontrol"
    ],
    en: [
      "semver parser",
      "semantic version",
      "version parser"
    ]
  },
  howItWorks: {
    tr: "Her satır Semantic Versioning 2.0 kurallarına göre denetlenir; geçerliyse major, minor, patch, ön sürüm (beta.3) ve derleme (+build.5) parçaları gösterilir, değilse neden uymadığı belirtilir. Başındaki v harfi kabul edilir.",
    en: "Each line is checked against Semantic Versioning 2.0; valid versions are split into major, minor, patch, pre-release (beta.3) and build (+build.5), invalid ones are flagged. A leading v is accepted."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
