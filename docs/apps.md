# TACT.id — Dokumentasi Teknis

Fansite **Jazzlyn Trisha — JKT48 Generasi 12**. Vue 3 + Vite + TypeScript, SPA statis tanpa backend.

## Stack

- Vue 3 (`<script setup lang="ts">`) + vue-router
- Vite 8 + `vue-tsc` untuk build/type-check
- Pinia terpasang (belum dipakai secara aktif)
- Styling: CSS global (`src/assets/main.css`) + scoped style per komponen
- Format: `oxfmt`

## Halaman & Rute

Definisi rute ada di `src/router/default.ts`, dengan rute game di `src/router/game.ts` dan rute error di `src/router/error.ts` (judul dokumen dinamis lewat `meta.title` dan hook `router.afterEach` di `src/router/index.ts`).

| Path | Nama | Komponen |
| --- | --- | --- |
| `/` | home | `views/HomeView.vue` |
| `/news` | news | `views/NewsView.vue` |
| `/news/:slug` | news-detail | `views/NewsDetailView.vue` |
| `/about` | about | `views/AboutView.vue` |
| `/corner` | corner | `views/CornerView.vue` |
| `/schedule` | schedule | `views/ScheduleView.vue` |
| `/admin-dash` | admin-login | `views/admin/AdminLoginView.vue` |
| `/admin-dash/dashboard` | admin-dashboard | `views/admin/AdminDashboardView.vue` |
| `/admin-dash/wall` | admin-wall | `views/admin/AdminWallView.vue` |
| `/admin-dash/banned-words` | admin-banned-words | `views/admin/AdminBannedWordsView.vue` |
| `/admin-dash/news` | admin-news | `views/admin/AdminNewsView.vue` |
| `/admin-dash/news/new`, `/admin-dash/news/:id` | admin-news-new / admin-news-edit | `views/admin/AdminNewsEditView.vue` |
| `/admin-dash/news/:id/detail` | admin-news-detail | `views/admin/AdminNewsDetailView.vue` |
| `/game/sapiterbang` | game-sapiterbang | `views/game/SapiterbangGame.vue` |
| `/game/balon` | game-balon | `views/game/BalonGame.vue` |
| `/game/trishasorter` | game-trishasorter | `views/game/TrishasorterGame.vue` |
| `/game/lukisan` | game-lukisan | `views/game/LukisanGame.vue` |
| `/game/monopoli` | game-monopoli | `views/game/MonopoliGame.vue` |
| `/403`, `/404`, `/500`, `/502`, `/503`, `/504` | error-<kode> | `views/ErrorView.vue` |
| `/error/:code` | error-code | `views/ErrorView.vue` (kode tak dikenal → 404) |
| `/:pathMatch(.*)*` | not-found | `views/ErrorView.vue` (catch-all → 404) |

Halaman error memakai metadata di `src/data/errors.ts` (judul, label, deskripsi, emoji per kode). Untuk menambah kode baru, cukup tambahkan entri di `errorMeta` — rute `/kode` otomatis dibuat.

`scrollBehavior`: kembali ke posisi simpan pada back/forward, scroll ke anchor dengan offset header 96px, selain itu mulai dari atas.

## Struktur Direktori

```
src/
├── App.vue                 # shell situs: header, nav mobile, outlet rute
├── assets/
│   ├── main.css            # token tema (--bg, --ink, --accent, --tag-*, dst)
│   └── games/*.css         # CSS game, auto-scope ke root class .g-<game>
├── components/             # SiteFooter, CountdownTimer, GallerySection,
│                           # MessageWall, TimelineWheel, TrishaBot, RekapArchive
├── data/                   # konten: site, profile, news, corner, timeline, bot
├── games/*.ts              # logika game (auto-generated, di-instrumentasi)
├── lib/api.ts              # helper fetch API (VITE_API_URL / proxy dev)
├── router/                 # index.ts (router + judul), default.ts, game.ts, error.ts
└── views/
    ├── HomeView.vue, NewsView.vue, NewsDetailView.vue,
    │   AboutView.vue, CornerView.vue
    └── game/*.vue          # wrapper Vue tiap game
public/                     # images, video, audio, pdf
scripts/generate-games.mjs  # generator game dari ../home/<game>.html
docs/apps.md                # dokumen ini
```

## Sistem Game

Game tidak lagi berupa HTML lepas. Alur:

1. `scripts/generate-games.mjs` membaca `../home/<game>.html` (markup, `<style>`, `<script>`).
2. Markup → template Vue; CSS → `src/assets/games/<game>.css` dengan selector di-scope di bawah root `.g-<game>`; JS → `src/games/<game>.ts` dibungkus `mountGame(handlers)`.
3. Instrumentasi otomatis pada JS: `setInterval`, `requestAnimationFrame`, `new Audio`, listener `window`/`document`/`document.body`, dan `alert` diganti helper internal (`__iv`, `__raf`, `__audio`, `__winAdd`, `__alert`, ...) supaya bisa dibersihkan saat komponen unmount via `__destroy`.
4. `alert()` tidak lagi memblokir browser: `mountGame({ alert })` mengirim pesan ke wrapper Vue yang menampilkan **modal in-game** (antrian pesan, tombol OK, klik backdrop). Fallback ke `window.alert` bila handler tidak diberikan.

Regenerate (harus dijalankan dari root `fanbase-project`, karena memakai `process.cwd()`):

```sh
bun run games:generate
```

> `src/games/*.ts` dan `src/assets/games/*.css` **jangan diedit manual** — akan tertimpa. Ubah sumber di `../home/` lalu regenerate.

## Data & Konten

Semua konten statis ada di `src/data/`:

- `site.ts` — identitas, navigasi, sosial (dengan `icon`), hastag (`Hashtag` punya `query?` opsional untuk pencarian X).
- `profile.ts` — bio, funfact, slide hero, journey, rekap show.
- `news.ts` — daftar artikel + `getArticle(slug)` untuk halaman detail.
- `timeline.ts` — 18 event timeline + warna wheel.
- `corner.ts` — daftar game, TrishaTube, TrishaBook.
- `bot.ts` — basis pengetahuan TrishaBot.

### Rekap & Schedule dari API

Seksi rekap dipindah dari Home ke **halaman Schedule** (`/schedule`, `views/ScheduleView.vue`),
berlajur dua ala situs JYPE: kolom kiri judul + legenda kategori, kolom kanan
pemilih tahun, strip bulan (JAN–DEC), kalender bulanan, dan daftar kegiatan
bulan terpilih. Di bawahnya ada komponen `RekapArchive.vue` dengan tabel detail.

Endpoint backend:

- `GET /api/rekap` → tab kategori (Show, Live, Off Air, Konser) + jumlah.
- `GET /api/rekap/:key` → meta kategori + daftar sub-bagian.
- `GET /api/rekap/:key?section=&page=&limit=` → baris satu sub-bagian, terpaginasi (default 25).
- `GET /api/schedule/years` → tahun yang punya data + jumlah.
- `GET /api/schedule?year=&month=&category=` → kegiatan pada satu bulan.

Basis URL dari `VITE_API_URL` (lihat `.env.example`); bila kosong dipakai `/api`
yang diproksi oleh Vite ke `http://localhost:4000` saat `bun run dev`.
Data master (PDF → database) dijelaskan di `be-vue/README.md`.

### Berita dari API

Halaman publik **News** (`views/NewsView.vue`), **detail** (`NewsDetailView.vue`),
dan slider berita di Home kini mengambil dari `GET /api/news*` lewat
`src/lib/news.ts` (normalisasi ke `NewsArticle`), dengan **fallback** ke data
statis `src/data/news.ts` bila API tidak tersedia.

Kelola berita lewat dashboard admin: `/admin-dash/news` (daftar + filter status +
cari) dan editor `/admin-dash/news/new` atau `/admin-dash/news/:id`
(judul, slug, excerpt, cover, tag, status, tanggal, paragraf).

## Admin dashboard (`/admin-dash`)

Memakai template **Berry Admin** dari `public/berry-admin/`. Rute terpisah di
`src/router/admin.ts` (diimpor `default.ts`) dan semuanya berprefix `/admin-dash`:

- `/admin-dash` — login (**email + password** admin; `POST /api/admin/login`).
- `/admin-dash/dashboard` — kartu statistik (`/api/admin/stats`).
- `/admin-dash/wall` — moderasi dinding pesan (`/api/admin/wall`).
- `/admin-dash/banned-words` — kelola kata terlarang (`/api/admin/banned-words`).
- `/admin-dash/news` — berita (`/api/admin/news`).
- `/admin-dash/performance` — rekap pertunjukan (`/api/admin/performance`), filter kategori/section + CRUD.
- `/admin-dash/event` — agenda MNG/2-shot/video call (`/api/admin/event`), CRUD + tautkan ke performance.
  Master kategori event dikelola dari panel "Kategori Event" di halaman yang sama
  (`/api/admin/event-category`): 1 kategori → banyak event. Kategori event dan
  kategori rekap berbagi tabel `rekap_categories`, dibedakan kolom `scope`
  (`rekap` / `event`).

## Zona waktu

- Kolom `timestamp` di database **disimpan sebagai UTC** (konvensi Prisma),
  walau session timezone Postgres = `Asia/Jakarta`.
- Kolom `date` (`performed_at`, `event_date`, `published_at`) = tanggal murni.
- Format tampilan (semua lewat `src/lib/datetime.ts`):
  - `formatDateOnly()` → kolom `date`, pakai `getUTC*` supaya hari tidak bergeser.
  - `formatDateTimeWIB()` / `formatDateTimeShortWIB()` → kolom `timestamp`,
    ditampilkan dalam WIB (`Asia/Jakarta`), sama dengan yang dilihat fans.
  - `toWibDateTimeInput()` / `wibInputToIso()` → form `datetime-local` di admin
    memakai waktu WIB, disimpan kembali sebagai UTC.

Detail:
- `src/views/admin/` — `AdminLayout.vue` (sidebar + topbar Berry) dan halaman lain.
- `src/composables/useBerryAssets.ts` — memuat CSS Berry **hanya** selama area admin
  terbuka, lalu melepasnya supaya tema situs utama tidak terganggu.
- `src/lib/adminAuth.ts` — simpan sesi login di `localStorage` (`tact.adminSession`)
  + pembungkus fetch ber-`Authorization: Bearer <sessionToken>`.
- Guard route: halaman ber-`requiresAdmin` diarahkan ke login bila belum ada sesi;
  login dilewati bila sudah masuk.
- Header/footer/chat situs utama disembunyikan otomatis di `/admin-dash/*` (lihat `App.vue`).

## Tema

Token di `src/assets/main.css`: `--bg`, `--bg-sky`, `--surface`, `--surface-2`, `--ink`, `--muted`, `--line`, `--accent`, `--accent-strong`, `--tag-bg`, `--tag-border`, `--tag-ink`. Komponen sebaiknya memakai variabel ini, bukan warna literal. Header berganti warna teks saat berada di atas hero Home.

## Integrasi Eksternal

- **Dinding pesan** (`src/components/MessageWall.vue`) mengirim POST ke Google Apps Script:
  `https://script.google.com/macros/s/AKfycbzQoiHGwJa0wZ2rdDFGfg5v9fMpUN0pP5PMd-YL_7vkGD-njU07Uock2vQ7iuxbjfPy/exec`
- **Embed** di Home: Schedule (iframe Google Calendar).
- Tidak ada database/server sendiri; seluruh data konten statis di bundle.

## Perintah

```sh
bun install            # install dependensi
bun dev                # dev server Vite
bun run type-check     # vue-tsc --build
bun run build-only     # vite build saja
bun run build          # type-check + build (output ke dist/)
bun run preview        # pratinjau hasil build
bun run format         # oxfmt src/
bun run games:generate # regenerate game dari ../home
```

Requirement Node: `^22.18.0 || >=24.12.0`.

## Catatan

- Build statis SPA — server perlu fallback `index.html` untuk semua rute (history mode).
- `public/` memuat aset besar (video/audio/pdf); pertimbangkan kompresi/streaming bila di-deploy.
