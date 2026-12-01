// Metadata halaman error TACT.id. Dipakai router (untuk meta & judul) dan
// ErrorView (untuk konten). Kode HTTP yang didukung:
export type ErrorCode = 403 | 404 | 500 | 502 | 503 | 504

export type ErrorInfo = {
  title: string
  label: string
  desc: string
  emoji: string
}

export const errorMeta: Record<ErrorCode, ErrorInfo> = {
  403: {
    title: 'Akses Ditolak',
    label: 'Forbidden',
    desc: 'Kamu tidak punya izin untuk membuka halaman ini.',
    emoji: '🚫',
  },
  404: {
    title: 'Halaman Tidak Ditemukan',
    label: 'Not Found',
    desc: 'Halaman yang kamu cari tidak ada atau sudah dipindahkan.',
    emoji: '🧭',
  },
  500: {
    title: 'Kesalahan Server',
    label: 'Internal Server Error',
    desc: 'Terjadi masalah di sisi server. Coba beberapa saat lagi.',
    emoji: '🛠️',
  },
  502: {
    title: 'Gateway Bermasalah',
    label: 'Bad Gateway',
    desc: 'Server menerima respons yang tidak valid dari layanan lain.',
    emoji: '🔌',
  },
  503: {
    title: 'Layanan Tidak Tersedia',
    label: 'Service Unavailable',
    desc: 'Layanan sedang sibuk atau dalam pemeliharaan. Coba lagi nanti.',
    emoji: '⏳',
  },
  504: {
    title: 'Waktu Habis',
    label: 'Gateway Timeout',
    desc: 'Server tidak menerima respons tepat waktu. Coba muat ulang halaman.',
    emoji: '⌛',
  },
}

export const errorCodes = Object.keys(errorMeta).map(Number) as ErrorCode[]

export function normalizeErrorCode(value: unknown): ErrorCode {
  const code = Number(value)
  return (errorCodes as number[]).includes(code) ? (code as ErrorCode) : 404
}
