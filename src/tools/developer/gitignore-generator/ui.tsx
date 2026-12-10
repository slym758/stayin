"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Output, TextInput } from "@/components/tool/Panels";

const T: Record<string, { group: "lang" | "fw" | "os" | "ide" | "tool"; lines: string[] }> = {
  Node: { group: "lang", lines: ["node_modules/", "npm-debug.log*", "yarn-debug.log*", "yarn-error.log*", "pnpm-debug.log*", ".pnpm-store/", ".npm/", "*.tsbuildinfo", "coverage/", ".eslintcache"] },
  Python: { group: "lang", lines: ["__pycache__/", "*.py[cod]", "*.egg-info/", ".venv/", "venv/", "env/", ".pytest_cache/", ".mypy_cache/", ".ruff_cache/", "dist/", "build/", ".coverage", "htmlcov/", ".ipynb_checkpoints/"] },
  Java: { group: "lang", lines: ["*.class", "*.jar", "*.war", "target/", "build/", ".gradle/", "hs_err_pid*", "out/"] },
  Go: { group: "lang", lines: ["*.exe", "*.test", "*.out", "bin/", "vendor/", "go.work"] },
  Rust: { group: "lang", lines: ["target/", "**/*.rs.bk", "Cargo.lock  # kütüphanelerde"] },
  ".NET": { group: "lang", lines: ["bin/", "obj/", "*.user", "*.suo", ".vs/", "*.nupkg", "TestResults/"] },
  PHP: { group: "lang", lines: ["vendor/", "composer.phar", ".phpunit.result.cache", ".php-cs-fixer.cache"] },
  Ruby: { group: "lang", lines: ["*.gem", ".bundle/", "vendor/bundle/", "log/", "tmp/", "coverage/"] },
  Swift: { group: "lang", lines: [".build/", "DerivedData/", "*.xcuserstate", "xcuserdata/", "Pods/", "*.ipa", "*.dSYM.zip"] },
  "C/C++": { group: "lang", lines: ["*.o", "*.obj", "*.a", "*.lib", "*.so", "*.dll", "*.exe", "build/", "cmake-build-*/", "CMakeCache.txt", "CMakeFiles/"] },
  "Next.js": { group: "fw", lines: [".next/", "out/", "next-env.d.ts", ".vercel/"] },
  Nuxt: { group: "fw", lines: [".nuxt/", ".output/", ".data/"] },
  Vite: { group: "fw", lines: ["dist/", "dist-ssr/", "*.local"] },
  Angular: { group: "fw", lines: [".angular/", "dist/"] },
  Django: { group: "fw", lines: ["*.log", "db.sqlite3", "media/", "staticfiles/", "local_settings.py"] },
  Laravel: { group: "fw", lines: ["vendor/", "node_modules/", "public/storage", "public/hot", "storage/*.key", ".phpunit.result.cache", "Homestead.json"] },
  Flutter: { group: "fw", lines: [".dart_tool/", ".flutter-plugins", ".flutter-plugins-dependencies", "build/", ".pub-cache/"] },
  Android: { group: "fw", lines: ["*.apk", "*.aab", ".gradle/", "local.properties", "captures/", ".externalNativeBuild/", ".cxx/"] },
  Unity: { group: "fw", lines: ["[Ll]ibrary/", "[Tt]emp/", "[Oo]bj/", "[Bb]uild/", "[Bb]uilds/", "[Ll]ogs/", "[Uu]ser[Ss]ettings/", "*.csproj", "*.sln"] },
  macOS: { group: "os", lines: [".DS_Store", ".AppleDouble", ".LSOverride", "._*", ".Spotlight-V100", ".Trashes"] },
  Windows: { group: "os", lines: ["Thumbs.db", "ehthumbs.db", "Desktop.ini", "$RECYCLE.BIN/", "*.lnk"] },
  Linux: { group: "os", lines: ["*~", ".fuse_hidden*", ".directory", ".Trash-*", ".nfs*"] },
  "VS Code": { group: "ide", lines: [".vscode/*", "!.vscode/settings.json", "!.vscode/extensions.json", "*.code-workspace"] },
  JetBrains: { group: "ide", lines: [".idea/", "*.iml", "*.iws"] },
  Vim: { group: "ide", lines: ["*.swp", "*.swo", "Session.vim", ".netrwhist"] },
  "Ortam (.env)": { group: "tool", lines: [".env", ".env.*", "!.env.example"] },
  Docker: { group: "tool", lines: ["docker-compose.override.yml", ".docker/"] },
  Terraform: { group: "tool", lines: [".terraform/", "*.tfstate", "*.tfstate.*", "crash.log", "*.tfvars", ".terraform.lock.hcl"] },
  Logs: { group: "tool", lines: ["logs/", "*.log", "*.pid"] },
};
const GROUPS = { lang: ["Diller", "Languages"], fw: ["Çatılar ve platformlar", "Frameworks & platforms"], os: ["İşletim sistemleri", "Operating systems"], ide: ["Editörler", "Editors"], tool: ["Araçlar", "Tools"] } as const;

export default function GitignoreGenerator() {
  const tr = useI18n().locale === "tr";
  const [sel, setSel] = useState<string[]>(["Node", "Next.js", "macOS", "Windows", "VS Code", "Ortam (.env)"]);
  const [extra, setExtra] = useState("");
  const [q, setQ] = useState("");
  const seen = new Set<string>();
  const blocks = sel.map((n) => {
    const lines = T[n].lines.map((l) => (tr ? l : l.replace("  # kütüphanelerde", "  # for libraries"))).filter((l) => (seen.has(l) ? false : (seen.add(l), true)));
    return lines.length ? `# ${n === "Ortam (.env)" && !tr ? "Environment (.env)" : n}\n${lines.join("\n")}` : "";
  }).filter(Boolean);
  if (extra.trim()) blocks.push(`# ${tr ? "Özel" : "Custom"}\n${extra.trim()}`);
  const toggle = (n: string) => setSel((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <TextInput label={tr ? "Ara" : "Search"} value={q} onChange={setQ} mono={false} />
        {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((g) => (
          <fieldset key={g}>
            <legend className="mb-1 text-sm font-medium">{GROUPS[g][tr ? 0 : 1]}</legend>
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(T).filter((n) => T[n].group === g && n.toLowerCase().includes(q.toLowerCase())).map((n) => (
                <button key={n} type="button" aria-pressed={sel.includes(n)} onClick={() => toggle(n)} className={`rounded-full border-[1.5px] border-ink px-3 py-1 text-sm ${sel.includes(n) ? "bg-ink text-paper" : ""}`}>{n === "Ortam (.env)" && !tr ? "Environment (.env)" : n}</button>
              ))}
            </div>
          </fieldset>
        ))}
        <label className="block text-sm font-medium">{tr ? "Ek satırlar" : "Extra lines"}
          <textarea rows={3} value={extra} onChange={(e) => setExtra(e.currentTarget.value)} className="mt-1 w-full rounded-[12px] border-[1.5px] border-ink bg-paper p-3 font-mono text-sm" />
        </label>
      </div>
      <Output label=".gitignore" value={blocks.join("\n\n") + "\n"} rows={24} />
    </div>
  );
}
