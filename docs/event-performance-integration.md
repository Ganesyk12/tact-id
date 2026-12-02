# Event → Performance Integration & About Slider

**Tanggal:** 2 Desember 2026
**Scope:** Frontend `fanbase-project` + Backend `be-vue`

---

## 1. Ringkasan

Event sekarang memakai model **one-to-many**:

- **Performance** = master/kartu per tipe event (Video Call, Meet & Greet, 2-Shot).
- **Event** = sesi/jadwal yang menunjuk ke satu performance (`events.performance_id`).
- **AboutView** menampilkan slider dari data performance event, bukan card event terpisah.

### Mapping data

| Field performance | Sumber |
|---|---|
| `categoryId` | kategori event |
| `section` | `rekap_categories.key` (mis. `video-call`) |
| `name` | `events.title` event pertama |
| `performedAt` | `events.starts_at` event pertama |
| `endDate` | `null` (end date per sesi ada di events) |
| `note` | key kategori event (`video-call`, `meet-greet`, `2-shot`) |

### Data saat ini

| Performance | Kategori | Note | Event |
|---|---|---|---|
| #253 | Video Call | `video-call` | 3 sesi |
| #254 | Meet & Greet | `meet-greet` | 4 sesi |
| #255 | 2-Shot | `2-shot` | 2 sesi |

---

## 2. Perubahan Backend (`be-vue`)

### Endpoint publik baru

```
GET /api/event-performances
```

- Filter: `isPublished`, `note != null`, `category.scope = 'event'`
- Include semua sesi `events` (start, end, image, location)
- Dipakai slider AboutView

### Script sinkronisasi

`be-vue/scripts/sync-event-performances.ts`

- Satu kategori event → satu performance master
- Menautkan semua event kategori ke performance tersebut
- Idempoten, aman dijalankan ulang

Jalankan:

```bash
cd be-vue
bun run scripts/sync-event-performances.ts
```

### Admin event

- Event baru/update tanpa `performanceId` otomatis ditautkan berdasarkan kategori.
- `events.title` sekarang **opsional**:
  - diisi → dipakai
  - kosong → otomatis `performance.name`
  - tidak ada performance → fallback label kategori
- Meta event (`/api/admin/event/meta`) sekarang mengirim `note` performance agar admin bisa mendeteksi master event.

---

## 3. Perubahan Frontend (`fanbase-project`)

### API client

`src/lib/api.ts`

- `PublicEvent`
- `EventPerformanceSession`
- `EventPerformanceCard`
- `getEvents(upcoming?)`
- `getEventPerformances()`

### AboutView

- Card event terpisah dihapus.
- Slider hero memakai `eventSlides` dari `getEventPerformances()`.
- Satu slide = satu performance:
  - label = kategori
  - title = `performance.name`
  - lines = semua sesi (`start – end`, lokasi)
  - image = `image_url` event pertama
- Ada state loading / error / kosong.

### Admin Event

- Form judul jadi **“Judul (opsional)”**.
- Placeholder & hint: kosongkan untuk mengambil dari performance.
- Validasi minimal 3 karakter di frontend dihapus.
- `image_url` mendukung:
  - path lokal: `/images/hero.webp`
  - URL penuh: `https://r2.domain/hero.webp`
  - dinormalisasi lewat `assetUrl()`
- Preview gambar realtime.
- Tooltip panduan setup event (icon info di header card):
  - status master tersedia
  - kategori yang belum punya master
  - opsi setup atau biarkan kosong

---

## 4. Verifikasi

- `GET /api/event-performances` → 200, 3 item
- Render `/about` → 3 slide event dengan jadwal lengkap
- Type-check frontend (`npm run type-check`) → lolos
- Type-check backend (`bun run typecheck`) → lolos
- Build frontend (`npm run build-only`) → lolos

---

## 5. Catatan / Batasan

1. `performance.name` yang berubah **tidak** otomatis mengubah `events.title` lama. Judul event hasil resolve hanya diperbarui saat event disimpan ulang.
   - Slider publik tetap mengikuti `performance.name` karena membaca performance, bukan `events.title`.
2. `performance.section` untuk event berisi key event (`video-call`, dll), sementara validasi section form performance admin masih khusus rekap. Performance event belum dikelola lewat menu Performance admin.
3. Gambar performance memakai `image_url` event pertama. Belum ada kolom gambar khusus di performance.
4. Badge `0 timeline` berasal dari `_count.timelineEvents` (relasi `timeline_events.performance_id`), bukan dari events.
5. Kategori event baru memerlukan script sync sekali agar performance master-nya dibuat.

---

## 6. Plan Update Berikutnya

### Prioritas 1 — Konsistensi data

- [ ] Putuskan apakah `events.title`:
  - tetap disimpan hasil resolve (sekarang), atau
  - dibaca live dari `performance.name` lewat join/fallback di API.
- [ ] Samakan perilaku saat `performance.name` berubah tanpa edit event.
- [ ] Tambahkan validasi/indikator di admin jika kategori belum punya performance master.

### Prioritas 2 — Otomatisasi master performance

- [ ] Buat performance master otomatis saat kategori event baru dibuat / event pertama disimpan.
- [ ] Pindahkan logika sync ke endpoint admin atau tombol “Sync performance” agar tidak perlu CLI.
- [ ] Tambahkan script ke `package.json` (`event:sync`).

### Prioritas 3 — Timeline & statistik

- [ ] Tautkan `timeline_events.performance_id` untuk performance event jika relevan.
- [ ] Rapikan badge `_count` agar tidak menampilkan `0 timeline`:
  ```vue
  <span v-if="item._count.events">{{ item._count.events }} event</span>
  <span v-if="item._count.timelineEvents">{{ item._count.timelineEvents }} timeline</span>
  ```
- [ ] Tambahkan aksi edit cepat dari kartu/slider event.

### Prioritas 4 — Media & tampilan

- [ ] Pertimbangkan kolom `image_url` khusus di `performances`.
- [ ] Tambahkan fallback image bila URL R2 gagal dimuat.
- [ ] Optimasi ukuran gambar event (WebP/AVIF) dan lazy loading konsisten.

### Prioritas 5 — Kualitas

- [ ] Tambahkan test untuk `assetUrl()` (path lokal, URL penuh, `//`, `data:`).
- [ ] Tambahkan test backend untuk `GET /api/event-performances`.
- [ ] Dokumentasikan alur setup event di README admin.
