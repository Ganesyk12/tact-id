/**
 * URL aset (gambar/pdf) dari API.
 *
 * Path di database disimpan relatif, mis. `/images/trishanews1.jpg`.
 * Secara default dibiarkan relatif → otomatis mengikuti origin FE yang sedang
 * diakses ( handy saat FE pindah domain / deploy ke Cloudflare Pages).
 *
 * Kalau aset mau di-host di origin lain (R2, bucket, CDN), set
 * `VITE_ASSET_BASE_URL` saat build — tanpa perlu mengubah data di database.
 */
const ASSET_BASE = (import.meta.env.VITE_ASSET_BASE_URL as string | undefined)?.replace(/\/+$/, '') ?? ''

export function assetUrl(path: string | null | undefined): string {
  if (!path) return ''
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path
  }
  if (!ASSET_BASE) return path
  return `${ASSET_BASE}${path.startsWith('/') ? '' : '/'}${path}`
}
