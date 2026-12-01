/**
 * Format tanggal untuk seluruh situs.
 *
 * Penyimpanan di database:
 *   - kolom `date`          → tanggal murni (tanpa jam, tanpa timezone)
 *   - kolom `timestamp`     → SELALU disimpan sebagai UTC (konvensi Prisma),
 *                              walau session timezone Postgres = Asia/Jakarta
 *
 * Jadi:
 *   - kolom `date`       → format dengan UTC supaya hari tidak bergeser
 *   - kolom `timestamp`  → format dalam WIB (Asia/Jakarta) supaya jam yang
 *                          dilihat admin sama dengan jam yang dilihat fans
 */

export const WIB = 'Asia/Jakarta'

/** Offset WIB tetap +07:00 (Indonesia tidak punya DST). */
const WIB_OFFSET_MS = 7 * 60 * 60 * 1000

const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]

/** Tanggal saja (kolom `date`): pakai UTC, tidak pernah bergeser hari. */
export function formatDateOnly(value: string | null | undefined): string {
  if (!value) return '—'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '—'
  return `${d.getUTCDate()} ${MONTHS_ID[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

/** Tanggal + jam (kolom `timestamp` UTC) dalam zona WIB. */
export function formatDateTimeWIB(value: string | null | undefined): string {
  if (!value) return '—'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '—'
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: WIB,
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(d)
}

/** Tanggal + jam singkat (mis. "1 Des 2026, 21.05"). */
export function formatDateTimeShortWIB(value: string | null | undefined): string {
  if (!value) return '—'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '—'
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: WIB,
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d)
}

/**
 * Nilai `datetime-local` (tanpa timezone) dari timestamp UTC,
 * ditulis dalam waktu WIB supaya jam yang diketik admin = jam WIB.
 */
export function toWibDateTimeInput(value: string | null | undefined): string {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  return new Date(d.getTime() + WIB_OFFSET_MS).toISOString().slice(0, 16)
}

/**
 * Nilai `datetime-local` (waktu WIB) → ISO dengan offset +07:00,
 * supaya server menyimpannya sebagai UTC.
 */
export function wibInputToIso(value: string): string | null {
  if (!value) return null
  const d = new Date(`${value}:00+07:00`)
  if (Number.isNaN(d.getTime())) return null
  return d.toISOString()
}
