# TACT.id

Fansite **Jazzlyn Trisha — JKT48 Generasi 12**.

## Halaman

- `/` — Home: hero, about teaser, Trisha News, galeri, countdown, jadwal, dinding pesan.
- `/news` — daftar berita; `/news/:slug` — detail artikel.
- `/about` — bio, funfact, journey, rekap show, timeline, hashtag.
- `/corner` — TrishaGame, TrishaTube, TrishaBook.
- `/schedule` — kalender & rekap penampilan Trisha (show, live, off air, konser).
- `/game/*` — 5 game interaktif: sapi terbang, balon, sorter, lukisan, monopoli.
- `/admin-dash` — dashboard admin (login email + password).

## Deploy (Cloudflare Pages)

| Setting     | Nilai                    |
| ----------- | ------------------------ |
| Build command | `bun run build`        |
| Build output  | `dist`                 |
| Node/Bun version | 22+ (atau `bun` builder) |

Environment variables (di set di dashboard Pages):

```sh
VITE_API_URL=https://api.tact.id      # origin backend (WAJIB di production)
VITE_ASSET_BASE_URL=                  # opsional, default: path relatif
```

Yang sudah disiapkan di repo:

- `public/_redirects` → SPA fallback (`/* /index.html 200`). Tanpa ini, buka
  atau refresh URL dalam (`/news/<slug>`, `/admin-dash/dashboard`) akan 404.
- `public/_headers` → cache aset statis (`/images/*`, `/pdf/*`, …) 1 tahun.
- Semua gambar/pdf ada di `public/` → otomatis ikut ter-deploy.

### Jalur gambar (tidak perlu diubah di database)

Path aset di database disimpan **relatif**, contoh `/images/trishanews1.jpg`,
`/pdf/show.pdf`. Browser me-resolve-nya terhadap origin FE yang sedang diakses,
jadi:

```
https://tact-id.pages.dev/news  →  <img src="/images/trishanews1.jpg">
                                →  https://tact-id.pages.dev/images/trishanews1.jpg  ✅
```

Kalau nanti aset mau di-host di origin lain (R2 / CDN), cukup set
`VITE_ASSET_BASE_URL=https://cdn.tact.id` saat build — **tanpa mengubah data
di database**. Helper: `src/lib/asset.ts` → `assetUrl()`.

### Backend

CORS di `be-vue` harus mengizinkan origin FE:

```sh
CORS_ORIGIN="https://tact-id.pages.dev,https://tact.id"
```

### Catatan ukuran

Cloudflare Pages membatasi **25 MiB per file**. Aset terbesar saat ini:

| File                          | Ukuran  |
| ----------------------------- | ------- |
| `public/video/trishahero.mp4` | 23,8 MB (mepet limit) |
| `public/images/book1.jpg`     | 8,8 MB  |

Total `dist/` ± 255 MB. Kalau nanti file bertambah, pindahkan video besar ke
R2/CDN dan set `VITE_ASSET_BASE_URL`.

### Kompresi aset (lossless)

Aset di `public/` sudah dikompresi **tanpa lowering kualitas**:

| Jenis | Tool                            | Efek                                    |
| ----- | ------------------------------- | --------------------------------------- |
| JPG   | `jpegtran -optimize -progressive` | restrukturisasi Huffman + progressive (pixel identik) |
| PNG   | `oxipng -o max --strip safe`    | kompresi lossless (pixel identik)        |
| SVG   | `svgo`                          | bersihkan (semantik identik)            |
| CSS   | `esbuild --minify`              | Beauty Admin (fungsional identik)        |
| MP4   | `ffmpeg -c copy +faststart`     | metadata dibuang, stream **tidak** di-re-encode |
| MP3   | `ffmpeg -c:a copy`              | metadata/ID3 dibuang, audio identik      |

Hasil: `public/` 251 MB → 232 MB, `dist/` 275 MB → 255 MB.
Verifikasi: seluruh 321 file gambar dibandingkan pixel-per-pixel dengan
versi asli (`compare -metric AE` = 0 → identik).

> Untuk file baru, jalankan tool yang sama. `webp` tidak dikompresi karena
> sudah lossy — mengompresnya lagi tidak menambah hemat berarti.
