export interface GameItem {
  title: string
  image: string
  href: string
  desc: string
}

export const games: GameItem[] = [
  {
    title: 'Sapi Terbang',
    image: '/images/trisha-game1.jpg',
    href: '/views/game/sapiterbang',
    desc: 'Terbang bersama sapi, hindari rintangan, kejar skor tertinggi.',
  },
  {
    title: 'Trisha Beli Balon',
    image: '/images/trisha-game2.jpg',
    href: '/views/game/balon',
    desc: 'Bantu Trisha belanja balon warna-warni di sepanjang jalan.',
  },
  {
    title: 'Trisha Sorter',
    image: '/images/trisha-game3.jpg',
    href: '/views/game/trishasorter',
    desc: 'Susun dan kelompokkan foto momen Trisha dengan cepat.',
  },
  {
    title: 'Lukisan Trisha',
    image: '/images/trisha-game4.jpg',
    href: '/views/game/lukisan',
    desc: 'Ungkap lukisan Trisha lewat permainan menyusun gambar.',
  },
  {
    title: 'Monopoli Gen 12',
    image: '/images/trisha-game5.jpg',
    href: '/views/game/monopoli',
    desc: 'Papan monopoli seru bareng member JKT48 Generasi 12.',
  },
]

export const videos = [
  'nFZHe742f8Q',
  'ZVj7V_Xu3s0',
  'TwbCMtqCL2k',
  'EyzHTRUQX6I',
  'vBgoWEzdYQ0',
  'FzEQFvYyQIs',
  'BWYWAFG0kDs',
  'KV7OJLiMu6g',
  'yzfHyMB5nn4',
  't8E0ta8w49M',
  'uyNL6bNVWzo',
]

export const books = [
  {
    image: '/images/book1.jpg',
    url: 'https://drive.google.com/file/d/1ngwM1EGNxhkRUY9c_LSBltJhsmjsuD0O/view',
  },
  {
    image: '/images/book2.jpg',
    url: 'https://drive.google.com/file/d/1YZQ4XvrXDXO-SUqQuETnPef3qYeH4O9o/view',
  },
]

export const archivePdfs = [
  { key: 'show', label: 'Show', file: '/pdf/show.pdf' },
  { key: 'live', label: 'Live', file: '/pdf/live.pdf' },
  { key: 'offair', label: 'Off Air', file: '/pdf/offair.pdf' },
  { key: 'konser', label: 'Konser', file: '/pdf/konser.pdf' },
]
