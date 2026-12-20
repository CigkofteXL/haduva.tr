# haduva.tr

Haduva resmi web sitesi (Astro 5) ve **Get The Discipline (`com.haduva.gtd`)** Android uygulaması için indirme & TR/EN gizlilik politikası vitrini.

## Sayfalar
- `/` — Haduva ana sayfa (Emerald tema)
- `/projelerimiz` — Aktif Haduva projeleri
- `/hakkimizda` — Hakkımızda
- `/gtd` — Get The Discipline tanıtım ve APK indirme sayfası (Obsidian/Amber tema, TR/EN)
- `/gtd/privacy` — Get The Discipline Gizlilik ve Veri Politikası (TR/EN, Play Console uyumlu)

## Yerel Geliştirme
```bash
npm install
npm run dev
```

## Üretim Derlemesi (Cloudflare Pages)
- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`

## APK Yayınlama
`/gtd` sayfasındaki indirme butonu bu reponun son Release paketindeki `gtd-latest.apk` dosyasına gider (`/releases/latest/download/gtd-latest.apk`).
Yeni sürüm çıktığında bu repoda bir Release açıp `gtd-latest.apk` dosyasını eklemeniz yeterlidir.
