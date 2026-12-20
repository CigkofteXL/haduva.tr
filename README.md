# haduva.tr

Haduva resmi web sitesi ve **Get The Discipline (GTD)** uygulama vitrini / gizlilik politikası sayfası (Astro 5, statik derleme).

## Sayfalar

- `/` — Haduva ana sayfa (Emerald siber tema)
- `/projelerimiz` — Aktif projeler (Get The Discipline, VarietyShop, açık kaynak araçlar)
- `/hakkimizda` — Haduva hakkında
- `/gtd` — Get The Discipline (`com.haduva.gtd`) tanıtım ve Android APK indirme sayfası (Obsidian & Amber tema, TR/EN)
- `/gtd/privacy` — Get The Discipline TR/EN Gizlilik ve Veri Politikası (Play Console uyumlu)

## Yerel Geliştirme

```bash
npm install
npm run dev
npm run build
```

## Cloudflare Pages Ayarları

- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Production branch:** `main`

## APK Yayınlama

`/gtd` sayfasındaki indirme butonu bu reponun son Release paketindeki `gtd-latest.apk` dosyasına yönlenir. Yeni sürüm yayınlamak için:

1. `get-the-discipline` deposundan derlenen `gtd-latest.apk` dosyasını indir.
2. Bu repoda yeni bir **Release** aç (ör. `v1.5.1`) ve `gtd-latest.apk` dosyasını ekle.
3. Reponun **Public** olduğundan emin ol; böylece indirme linki herkese açık çalışır.
