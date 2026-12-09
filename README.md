# Stayin

Tarayıcıda çalışan araç seti. Dosyalar hiçbir sunucuya yüklenmez: her araç
ziyaretçinin kendi tarayıcı sekmesinde çalışır. Site tamamen statiktir
(`next build` → `out/`), Cloudflare Pages gibi herhangi bir statik barındırmaya konur.

## Komutlar

| Komut | Ne yapar |
|---|---|
| `npm run dev` | Geliştirme sunucusu (http://localhost:3000) |
| `npm run build` | Statik site üretir: `out/` |
| `npm run check` | Tip kontrolü + lint + testler. Her değişiklikten sonra çalıştır |
| `npm run gen` | Araç kayıt dosyalarını yeniden üretir (dev/build/test bunu kendisi çağırır) |

## Mimari

```
src/
  app/                 Next.js sayfaları (statik)
    (root)/            "/" → tarayıcı diline yönlendirme
    [lang]/            /tr/… ve /en/… sayfaları, uygulama kabuğu
  core/                araçlardan bağımsız çekirdek
    types.ts           ToolMeta, ToolRun sözleşmeleri
    catalog.ts         araç listesi, istemciye giden hafif katalog
    chain.ts           araç zinciri motoru (çıktı → sonraki araç)
    runner.ts          aracı ana iş parçacığında ya da Web Worker'da çalıştırır
    search.ts          Türkçe karakter duyarsız arama (sikistir = sıkıştır)
    storage.ts         favoriler / son kullanılanlar (IndexedDB)
    routes.ts          yerelleştirilmiş adresler, dil değiştirme
  i18n/                diller ve arayüz sözlükleri (tr kaynak sözlüktür)
  components/          kabuk (menü, üst çubuk, arama) ve ortak araç bileşenleri
  tools/<kategori>/<araç-id>/
    meta.ts            araç bilgisi: ad, açıklama, adres, girdi/çıktı türleri (sadece veri)
    run.ts             (isteğe bağlı) arayüzsüz mantık: dosya alır, dosya döndürür
    ui.tsx             aracın arayüzü
```

### Temel kurallar

1. **meta.ts sadece veridir.** Menü, arama, SEO sayfaları ve sitemap yalnızca
   bunu okur; aracın kodu yalnızca kendi sayfasında indirilir.
2. **Her araç dosya alır, dosya verir.** Metin de `text/plain` bir `File`'dır.
   Bu yüzden bir aracın çıktısı uyumlu her araca gönderilebilir (zincir).
3. **Ağır işler worker'da.** `meta.worker: true` olan araçların `run`'ı Web
   Worker'da çalışır, sayfa donmaz.
4. **İki dil baştan.** Her metin `{ tr, en }` olarak yazılır. Eksik çeviri,
   tekrar eden adres ya da yanlış zincir bilgisi `npm test`'te hata verir.

## Yeni araç eklemek

1. `src/tools/<kategori>/<araç-id>/` klasörünü aç (`<araç-id>` tüm sitede tekil olmalı).
2. `meta.ts`: `defineTool({...})` ile bilgileri yaz. Örnek: `src/tools/image/resize-image/meta.ts`.
3. Dosya üreten bir araçsa `run.ts`: `defineRun({ defaults, run })`, ve meta'da `chainable: true`.
4. `ui.tsx`: dosya içeri → dosya dışarı araçları için `FileTool` yeterli; sadece ayar kontrollerini yaz.
5. Mantık için bir `*.test.ts` ekle, sonra `npm run check`.

Kayıt dosyaları (`src/tools/*.generated.ts`) otomatik üretilir, elle düzenlenmez.

## Yol haritası notları

- Yerel yapay zekâ (Ollama / LM Studio algılama → Chrome yerleşik AI → tarayıcıya
  model indirme) en sona bırakıldı; `core/` içinde tek bir "AI sağlayıcı" katmanı olarak eklenecek.
- ffmpeg.wasm gibi çok iş parçacıklı araçlar için `public/_headers`'a COOP/COEP eklenecek.

## CI ve yayın

- **CI** (`.github/workflows/ci.yml`): her push ve pull request'te tip kontrolü,
  lint, test ve statik build çalışır.
- **Yayın**: Cloudflare Workers (statik varlıklar). Cloudflare, GitHub deposuna bağlıdır ve
  `main`'e her push'ta siteyi derleyip yayınlar. Ayarlar `wrangler.jsonc` dosyasında:
  Worker yalnızca `out/` klasörünü sunar, sunucu kodu çalışmaz.

### Cloudflare kurulumu (bir kez)

Workers & Pages → projenin Settings → Build bölümünde:

| Ayar | Değer |
|---|---|
| Git deposu | `slym758/stayin`, dal `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Ortam değişkeni `NODE_VERSION` | `24` |
| Ortam değişkeni `NEXT_PUBLIC_SITE_URL` | `https://stayin.tools` (alan adı alınınca) |

Cloudflare'deki Worker adı `wrangler.jsonc` içindeki `name` ile aynı olmalı (`stayin`).
Elle yayın için: `npx wrangler login` ve sonra `npm run deploy`.

`public/_headers` güvenlik ve önbellek başlıklarını, `out/404.html` bulunamayan sayfaları sağlar.
