# haduva.tr

Haduva resmi web sitesi ve **Get The Discipline (`com.haduva.gtd`)** indirme & gizlilik politikası sayfaları (Astro statik site).

## Sayfalar
- `/` — Haduva ana sayfa (Emerald siber tema)
- `/projelerimiz` — Güncel Haduva projeleri
- `/hakkimizda` — Haduva hakkında
- `/gtd` — Get The Discipline (TR/EN, siyah/amber tema, doğrudan APK indirme)
- `/gtd/privacy` — Get The Discipline Gizlilik Politikası (TR/EN, Play Console uyumlu)
- `/privacy` — `/gtd/privacy` yönlendirmesi

## Cloudflare Pages Ayarları
- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`

## APK Yayınlama
`/gtd` sayfasındaki indirme butonu bu reponun **Releases** bölümündeki `latest` etiketi altında yer alan `gtd-latest.apk` dosyasına işaret eder (`/releases/latest/download/gtd-latest.apk`).

Private `get-the-discipline` reposundan derlenen `gtd-latest.apk` dosyasını bu reponun **Releases** bölümüne `gtd-latest.apk` adıyla yüklemen yeterlidir.
