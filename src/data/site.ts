export const site = {
  brand: 'TACT',
  domain: 'TACT.id',
  tagline: 'Fansite Jazzlyn Trisha · JKT48 Generasi 12',
  member: 'Jazzlyn Agatha Trisha',
  memberShort: 'Trisha',
  generation: 'JKT48 Generasi 12',
  team: 'Team Love',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'News', to: '/news' },
  { label: 'About', to: '/about' },
  { label: 'Corner', to: '/corner' },
  { label: 'Schedule', to: '/schedule' },
]

export const socials = [
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/jkt48.trisha/',
    icon: '/images/sosmed1.png',
  },
  { label: 'Threads', url: 'https://www.threads.net/@jkt48.trisha', icon: '/images/sosmed2.png' },
  { label: 'X / Twitter', url: 'https://x.com/JTrisha_JKT48', icon: '/images/sosmed3.png' },
  { label: 'TikTok', url: 'https://www.tiktok.com/@jkt48.trisha', icon: '/images/sosmed4.png' },
  { label: 'IDN App', url: 'https://www.idn.app/jkt48_trisha', icon: '/images/sosmed5.png' },
  {
    label: 'Showroom',
    url: 'https://www.showroom-live.com/r/JKT48_Trisha',
    icon: '/images/sosmed6.png',
  },
]

export type Hashtag = {
  tag: string
  desc: string
  /** Query pencarian X; kalau kosong pakai `tag`. */
  query?: string
}

export const hashtags: Hashtag[] = [
  {
    tag: '#TrishAfternoon',
    desc: 'Hashtag yang digunakan setiap sore hari untuk berbagi kehangatan bersama Trisha.',
  },
  {
    tag: '#TrishArt',
    desc: 'Digunakan untuk mengumpulkan berbagai karya dan kreativitas dari Trisha.',
  },
  {
    tag: '#Trisaturday',
    desc: 'Dipakai setiap hari Sabtu untuk posting keseruan weekend bersama Trisha!',
  },
  { tag: '#WannaSeeTrisha', desc: 'Untuk momen video call bareng Trisha — Wanna See Trisha!' },
  { tag: '#Trishaur', desc: 'Untuk berbagi momen sahur bersama Trisha di bulan Ramadhan.' },
  { tag: '#Trishelca', desc: 'Tempat Trisha membagikan foto-foto selfienya yang menggemaskan!' },
  { tag: '#CallTrisha', desc: 'Untuk momen video call bareng Trisha — Call Trisha!' },
  {
    tag: '#RuangBermain',
    desc: 'Untuk memberikan semangat dan dukungan kepada Trisha, seperti ruang bermain bersama!',
  },
  {
    tag: '#Inshastory',
    desc: 'Untuk membalas atau membagikan pesan spesial dari Trisha pada private message!',
  },
  {
    tag: '#Apre21Oshi',
    desc: 'Hashtag dukungan untuk @JTrisha_JKT48 setiap tanggal 21!',
    query: '#Apre21Oshi @JTrisha_JKT48',
  },
]

export const fanbaseHashtags = [
  '#TrishAfternoon',
  '#TrishArt',
  '#Trisaturday',
  '#WannaSeeTrisha',
  '#Trishaur',
  '#Trishelca',
  '#CallTrisha',
  '#RuangBermain',
  '#Inshastory',
]
