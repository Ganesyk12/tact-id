# TACT.id

Fansite **Jazzlyn Trisha — JKT48 Generasi 12**. Dibangun dengan Vue 3 + Vite + TypeScript, memakai gaya visual cerah (biru muda & putih) ala JYPE.

## Halaman

- `/` — Home: hero video, about teaser, Trisha News, Galeri, Countdown ulang tahun, Trisha Archive, Schedule, dan dinding pesan fans.
- `/news` — daftar berita terbaru.
- `/news/:slug` — detail artikel berita.
- `/about` — profil Trisha: bio, funfact, member journey, rekap show, timeline, dan hashtag.
- `/corner` — TrishaGame, TrishaTube, dan TrishaBook.
- `/views/game/sapiterbang`, `/views/game/balon`, `/views/game/trishasorter`, `/views/game/lukisan`, `/views/game/monopoli` — 5 game interaktif sebagai komponen Vue (memakai shell/header/footer situs, bukan halaman HTML lama).

## Struktur

- `src/data/` — konten situs (berita, profil, corner, chatbot, identitas).
- `src/components/` — komponen bersama (footer, countdown, galeri, dinding pesan, TrishaBot).
- `src/views/` — halaman rute.
- `src/views/game/` — komponen Vue tiap game.
- `src/games/*.ts` — logika game (auto-generated, di-instrumentasi untuk cleanup).
- `src/assets/games/*.css` — CSS game (auto-scope ke root class, tanpa bocor ke app).
- `public/` — aset (images, video, audio, pdf).

### Regenerate game

Game logika/CSS dihasilkan dari file referensi di `../home/<game>.html`:

```sh
bun run games:generate
```

## Setup

```sh
bun install
```

### Development

```sh
bun dev
```

### Type-check & build

```sh
bun run build
```

> Catatan: form "Tulis Pesan untuk Trisha" mengirim ke Google Apps Script (endpoint sama seperti situs referensi).
