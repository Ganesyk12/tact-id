export interface NewsArticle {
  slug: string
  n: number
  title: string
  date: string
  tag: string
  image: string
  excerpt: string
  body: string[]
}

const thanks =
  'Terima kasih untuk semua dukungan yang sudah diberikan oleh para fans selama ini. Perjalanan masih panjang, yuk terus dukung Trisha dan JKT48 bareng-bareng! 🚀✨'

export const articles: NewsArticle[] = [
  {
    slug: 'frontline-12-seconds',
    n: 11,
    title: 'Trisha Jadi Frontline di MV “12 Seconds” JKT48',
    date: '25 April 2026',
    tag: 'Berita',
    image: '/images/trishanews11.jpg',
    excerpt: 'MV “12 Seconds” menjadi langkah awal dimulainya...',
    body: [
      'MV “12 Seconds” menjadi langkah awal dimulainya setlist Team Love yang memperkenalkan deretan member dengan konsep yang fresh dan ceria. Video musik ini menampilkan kolaborasi dari Alya Amanda, Anindya Ramadhani, Aurellia, Aurhel Alana, Cathleen Nixie, Celline Thefani, Cynthia Yaputera, Fiony Alveria, Fritzy Rosmerian, Grace Octaviani, Hillary Abigail, Indah Cahya, Jazzlyn Trisha, Michelle Alexandra, dan Nayla Suji. Kehadiran mereka dalam satu karya menciptakan nuansa yang penuh warna sekaligus menjadi pembuka perjalanan baru bagi Team Love.',
      'Salah satu hal yang membuat MV ini terasa spesial adalah posisi Jazzlyn Trisha yang mendapatkan blocking nomor 3 dan masuk dalam jajaran front line. Dalam formasi tersebut, Trisha tampil berdampingan dengan Fiony Alveria, Michelle Alexandra, dan Fritzy Rosmerian. Penempatan ini menegaskan peran penting Trisha dalam keseluruhan penampilan, sekaligus memperlihatkan chemistry kuat di antara para member yang berada di garis depan.',
      'Di dalam MV “12 Seconds”, pesona Trisha terlihat begitu menonjol dengan ekspresi yang menggemaskan dan energi yang ceria. Salah satu momen yang mencuri perhatian adalah saat ia tampil dengan konsep unik sebagai “raksasa” yang tetap terlihat kawaii. Perpaduan antara konsep visual yang playful dan karakter Trisha yang natural membuat penampilannya terasa ikonik dan mudah diingat oleh para penggemar.',
      thanks,
    ],
  },
  {
    slug: 'request-hour-rhenai-kinshi-jourei',
    n: 10,
    title: 'Trisha & “Rhenai Kinshi Jourei” di Request Hour JKT48',
    date: '15 April 2026',
    tag: 'Berita',
    image: '/images/trishanews10.jpg',
    excerpt: 'Dalam rangka menyambut event Request Hour JKT48...',
    body: [
      'Dalam rangka menyambut event Request Hour JKT48, para penggemar kembali menunjukkan antusiasme tinggi melalui sistem voting yang telah disediakan. Fans dapat memberikan suara mereka dengan menggunakan kode vote yang diperoleh dari berbagai aktivitas resmi, seperti pembelian 2-shot, meet and greet, pertunjukan teater, hingga layanan video call. Sistem ini menjadi cara utama bagi fans untuk mendukung lagu favorit mereka agar mendapatkan peringkat terbaik di acara tersebut.',
      'Fanbase Trisha turut mengambil peran aktif dalam momentum ini dengan mengajak seluruh pendukungnya untuk memusatkan vote pada lagu Rhenai Kinshi Jourei. Kampanye ini dilakukan secara terorganisir melalui berbagai platform komunitas, dengan harapan dapat mengangkat posisi lagu tersebut dalam peringkat Request Hour. Ajakan ini tidak hanya sekadar bentuk dukungan, tetapi juga menjadi simbol kekompakan dan dedikasi para fans terhadap idol yang mereka dukung.',
      'Menariknya, upaya ini tidak dilakukan sendirian. Fanbase Trisha menjalin aliansi dengan dua fanbase lainnya, yaitu fanbase Lana dan Kimmy, untuk memperkuat perolehan vote bagi lagu tersebut. Kolaborasi lintas fanbase ini diharapkan mampu meningkatkan peluang kemenangan, sekaligus menunjukkan solidaritas antar komunitas fans dalam mendukung karya yang sama. Dengan semangat kebersamaan ini, lagu “Rhenai Kinshi Jourei” diharapkan dapat meraih hasil terbaik di Request Hour tahun ini.',
      thanks,
    ],
  },
  {
    slug: 'launching-birthday-tshirt',
    n: 9,
    title: 'Launching Birthday T-Shirt Trisha: Trishaland Adakan Giveaway👕',
    date: '25 Januari 2026',
    tag: 'Merch',
    image: '/images/trishanews9.jpg',
    excerpt: 'Trishaland turut mengadakan giveaway sebanyak 2 BDTS Trisha untuk para penggemar💕',
    body: [
      'Akhirnya yang ditunggu-tunggu, Birthday T-Shirt (BDTS) Trisha resmi diluncurkan pada 24 Januari 2026. Merchandise spesial ini menjadi bagian dari perayaan ulang tahun Trisha dan dapat dipesan melalui sistem pre-order hingga 6 Februari 2026. Para penggemar diimbau untuk tidak melewatkan kesempatan ini dan ikut menyamakan BDTS saat STS Trisha sebagai bentuk dukungan dan perayaan bersama.',
      'BDTS Trisha tidak hanya hadir sebagai merchandise, tetapi juga menyimpan makna perjalanan karier yang tergambar melalui deretan angka penting. Dimulai dari 18/11/23 sebagai debut Trisha sebagai JKT48 Trainee, dilanjutkan 17/12/23 debut perform di konser anniversary, 16/02/24 debut setlist Aitakatta bersama Generasi 11, hingga 30/05/24 shonichi Pajama Drive. Perjalanan tersebut berlanjut dengan pencapaian 03/05/25 sebagai Global Center di Pajama Drive, 10/05/25 Global Center di Aitakatta, 17/07/25 shonichi setlist reguler Ramune, 25/10/25 promosi sebagai member reguler, dan ditutup dengan 21/11/25 shonichi KiraKira Girls.',
      'Sebagai bagian dari kemeriahan peluncuran ini, Trishaland turut mengadakan giveaway sebanyak 2 BDTS Trisha untuk para penggemar. Giveaway ini diharapkan dapat menjadi bentuk apresiasi kepada fans yang terus mendukung perjalanan Trisha hingga saat ini. Syarat dan ketentuan giveaway dapat dilihat di sini.💕',
      thanks,
    ],
  },
  {
    slug: 'shonichi-sambil-menggandeng',
    n: 8,
    title: 'Trisha shonichi setlist Sambil Menggadeng Erat Tanganku✨',
    date: '24 Januari 2026',
    tag: 'Show',
    image: '/images/trishanews8.jpg',
    excerpt: 'Trisha resmi menjalani shonichi setlist Sambil Menggandeng Erat Tanganku 💕',
    body: [
      'Trisha resmi menjalani shonichi setlist Sambil Menggandeng Erat Tanganku, menandai babak baru dalam perjalanan kariernya bersama JKT48. Penampilan perdana ini menjadi momen penting bagi Trisha untuk menunjukkan perkembangan serta kematangannya di atas panggung, sekaligus memperkuat posisinya dalam setlist tersebut.',
      'Setlist Sambil Menggandeng Erat Tanganku dikenal dengan nuansa emosional dan kedekatan yang kuat antara member dan penonton. Melalui shonichi ini, Trisha berhasil membawakan setiap lagu dengan penuh penghayatan, menghadirkan atmosfer hangat yang membuat pertunjukan terasa lebih hidup dan berkesan bagi para penggemar yang hadir.',
      'Shonichi ini pun mendapat sambutan positif dari fans, yang melihatnya sebagai langkah lanjutan dari perjalanan Trisha setelah berbagai pencapaian sebelumnya. Kehadiran Trisha dalam setlist Sambil Menggandeng Erat Tanganku diharapkan dapat terus berkembang dan menghadirkan penampilan-penampilan terbaik di kesempatan berikutnya.💕',
      thanks,
    ],
  },
  {
    slug: 'team-love-jkt48-fight',
    n: 7,
    title: 'Trisha akan menjadi bagian Team Love: JKT48 Fight💕',
    date: '20 Desember 2025',
    tag: 'Berita',
    image: '/images/trishanews7.jpg',
    excerpt: 'Trisha diumumkan sebagai salah satu member yang tergabung dalam Team Love💕',
    body: [
      'JKT48 resmi memperkenalkan tagline baru bertajuk JKT48 FIGHT yang menandai semangat dan arah baru grup. Tagline ini diperkenalkan pada acara Konser Graduation Shania Gracia sekaligus Konser Anniversary JKT48, yang menjadi momen penting dalam perjalanan grup.',
      'Dalam era JKT48 FIGHT, JKT48 membagi para member ke dalam tiga tim utama, yaitu Team Love, Team Dream, dan Team Passion. Pembagian ini dilakukan untuk menampilkan karakter, warna, dan energi yang berbeda dari setiap tim dalam berbagai kegiatan JKT48 ke depannya.',
      'Pada pengumuman tersebut, Trisha diumumkan tergabung dalam Team Love. Ia berada satu tim bersama Alya, Anindya, Nayla, Lia, Lana, Cathy, Elin, Cynthia, Fiony, Fritzy, Gracie, Lily, Indah, dan Michie, yang siap membawa nuansa hangat dan penuh emosi khas Team Love di era baru JKT48.💕',
      thanks,
    ],
  },
  {
    slug: 'shonichi-kira-kira-girls',
    n: 6,
    title: 'Trisha shonichi setlist kira kira girls✨',
    date: '21 November 2025',
    tag: 'Show',
    image: '/images/trishanews6.jpg',
    excerpt: 'Shonichi pertunjukan setlist Kira Kira Girls berlangsung lancar 💕',
    body: [
      'Hari pertama pertunjukan setlist Kira Kira Girls menampilkan rangkaian lagu yang berlangsung sesuai susunan acara. Show dibuka dengan empat lagu awal, yaitu Indahnya Senyum Manismu, Aishiteraburu!, Sakura Kita Makan Bersama, dan Laptime Masa Remaja. Setelah itu, bagian unit dimulai dengan Candy yang dibawakan oleh Jemima, Intan, dan Lily, disusul Hubungan Kau dan Aku oleh Oline dan Erine.',
      'Unit berikutnya, Natasha yang Kucinta, diisi oleh Delynn, Nachia, dan Auwia, kemudian dilanjutkan oleh Maafkan Hai Permataku yang dibawakan Trisha bersama Kimmy, Ekin, dan Giaa. Setelah rangkaian unit selesai, show berlanjut ke 100 Meter ke Minimarket, kemudian Adyth dengan monolog oleh Erine sebagai pengantar.',
      'Menjelang akhir pertunjukan, setlist kembali diisi dengan lagu-lagu format full team, yaitu Cool Girl, Apakah Kau Melihat Mentari Senja?, Masa Depan yang Menyilaukan Mata, Everyday, Kachuusha, dan Gadis Remaja. Show ditutup dengan lagu penutup yang selalu berganti, dan pada hari pertama dibawakan Cowok Durian.💕',
      thanks,
    ],
  },
  {
    slug: 'gen-12-second-anniversary',
    n: 5,
    title: 'The celebration of Generation 12’s second anniversary✨',
    date: '18 November 2025',
    tag: 'Event',
    image: '/images/trishanews5.jpg',
    excerpt:
      'Perayaan 2nd Anniversary Generation 12 berlangsung ceria dengan berbagai momen penuh kehangatan',
    body: [
      'Perayaan 2nd Anniversary Generation 12 berlangsung ceria dengan berbagai momen penuh kehangatan yang dibagikan para anggota melalui konten dan aktivitas khusus untuk menandai dua tahun perjalanan mereka. Sejak awal, para member Gen 12 menyampaikan ucapan dan kesan yang membuat suasana perayaan terasa meriah meski tidak dilaksanakan di teater. Antusiasme para penggemar terlihat dari respons yang ramai dan penuh dukungan.',
      'Suasana perayaan semakin hidup dengan interaksi yang terjadi di media sosial. Unggahan foto, video, hingga cerita-cerita ringan dari para member memberi warna tersendiri dalam anniversary kali ini. Fans juga turut membagikan pesan, editan, dan momen favorit mereka selama dua tahun Gen 12, menciptakan atmosfer yang hangat dan menggembirakan di berbagai platform.',
      'Anniversary kedua ini menjadi kesempatan bagi Generation 12 untuk merayakan pencapaian mereka sejauh ini sekaligus menunjukkan rasa terima kasih kepada para pendukung mereka. Meski tidak digelar di lokasi tertentu, momen perayaan tetap terasa spesial berkat antusiasme kedua belah pihak. Semangat ceria dan optimisme Gen 12 pun menjadi penutup yang mempermanis perjalanan dua tahun mereka dan membuka harapan baru untuk tahun berikutnya.💕',
      thanks,
    ],
  },
  {
    slug: 'promosi-anggota-inti',
    n: 1,
    title: 'Trisha dipromosikan sebagai anggota inti JKT48✨',
    date: '25 Oktober 2025',
    tag: 'Berita',
    image: '/images/trishanews4.jpg',
    excerpt: 'Pada acara Meet and Greet Sister Reunion, Trisha dan...',
    body: [
      'Pada acara Meet and Greet Sister Reunion, Trisha dan seluruh Generasi 12 resmi dipromosikan menjadi anggota inti 💕 Kami dengan bangga dan penuh kebahagiaan ingin mengucapkan SELAMAT! untuk Trisha yang akhirnya resmi menjadi anggota inti JKT48! ✨🎉 Keputusan ini berlaku terhitung sejak 1 Januari 2026.',
      'Sejak awal bergabung, Trisha selalu nunjukkin kerja keras, semangat yang nggak pernah padam, dan perkembangan yang bikin kami semua bangga banget. Dari performa panggung yang selalu all-out, interaksi hangat bareng fans, sampai kontribusinya dalam berbagai kegiatan JKT48. Semuanya bukti kalau Trisha memang pantas berdiri di posisi ini! 💪❤️',
      'Semoga Trisha terus bersinar lebih terang lagi, tetap jadi energi positif di JKT48, dan makin dicintai banyak orang lewat perjalanan kariernya ke depan. Kami akan selalu support kamu, Sha! 🌟💕',
      thanks,
    ],
  },
  {
    slug: 'cosplay-bunga-matahari',
    n: 2,
    title: 'Trisha cosplay bunga matahari🌻',
    date: '15 Oktober 2025',
    tag: 'Video Call',
    image: '/images/trishanews3.jpg',
    excerpt: 'Trisha tampil lucu dan ceria dengan cosplay bunga matahari...',
    body: [
      'Trisha tampil lucu dan ceria dengan cosplay bunga matahari saat sesi video call! 🌻✨ Senyum lebarnya dan gaya playful yang ia tunjukkan bikin fans langsung jatuh hati. Penampilan kreatif itu jadi salah satu momen paling berkesan di hari itu karena begitu memancarkan keceriaan khas Trisha.',
      'Banyak penggemar langsung heboh di media sosial, ngasih komentar gemas dan pujian tak henti-henti. Kostum berwarna cerah yang ia kenakan seolah jadi simbol energi positif yang selalu dibawanya ke setiap pertemuan dengan fans. Makin dilihat, makin bikin senyum sendiri karena vibes-nya benar-benar menyenangkan! 💛',
      'Penampilan unik ini juga menjadi bukti bahwa Trisha terus menemukan cara untuk tampil menonjol dan menunjukkan perkembangan positif di setiap kesempatan. Dengan pesona ceria yang dimilikinya, tidak heran jika ia semakin dicintai dan mendapat dukungan yang semakin besar. Semoga ke depannya Trisha terus bersinar dan menghadirkan banyak momen tak terlupakan lainnya! 🌟💕',
      thanks,
    ],
  },
  {
    slug: 'teri-makasih-eajpark',
    n: 3,
    title: 'Teri Makasih dinotice eajpark🐟',
    date: '25 Juli 2025',
    tag: 'Sosmed',
    image: '/images/trishanews2.jpg',
    excerpt: 'Trisha mengunggah meme “Teri Makasih” dan mendapat...',
    body: [
      'Trisha mengunggah meme “Teri Makasih” dan mendapat perhatian dari EajPark lengkap dengan gambar ikan teri 🐟 dan emot tangan terima kasih 🙏 berhasil mencuri perhatian banyak orang! Unggahan yang awalnya hanya bentuk apresiasi untuk para penggemar ini semakin spesial ketika eaJ Park, atau nama aslinya Park Jae-hyung, adalah penyanyi solo Korea-Amerika yang sebelumnya dikenal sebagai vokalis dan gitaris utama grup musik rock DAY6 dari Korea ikut memberikan notice pada postingan tersebut 🌟.',
      'Respons hangat pun langsung berdatangan. Para fans dengan antusias membagikan ulang meme tersebut, bahkan membuat versi lain yang tak kalah kreatif 🎨. Interaksi yang tercipta juga merambah ke komunitas internasional, menunjukkan bagaimana ide sederhana dari Trisha bisa membawa senyum dan kebahagiaan ke lebih banyak orang 😊✨.',
      'Momen menyenangkan ini menjadi bukti bahwa Trisha terus menunjukkan kreativitas dan kedekatannya dengan penggemar 💛. Dengan perhatian dari figur global seperti Jae Park, langkah positif ini bisa menjadi awal dari lebih banyak kejutan dan pencapaian baru ke depannya 🚀🌈. Kita tetap dukung dan nantikan karya ceria Trisha berikutnya! 🌻💕',
      thanks,
    ],
  },
  {
    slug: 'shonichi-setlist-ramune',
    n: 4,
    title: 'Trisha Shonichi Setlist Ramune💕',
    date: '17 Juli 2025',
    tag: 'Show',
    image: '/images/trishanews1.jpg',
    excerpt: 'Penuh semangat, Trisha menjalani Shonichi setlist...',
    body: [
      'Penuh semangat, Trisha menjalani Shonichi setlist Ramune no Nomikata bersama yang lain💕. Pada debut ini, Trisha tampil di tengah para senior dari generasi yang lebih dulu bergabung di JKT48. Meskipun baru pertama kali turun di setlist ini, Trisha menunjukkan keyakinan diri yang kuat dan adaptasi yang sangat baik di atas panggung.',
      'Kombinasi antara semangat muda Trisha dan pengalaman para senior menciptakan chemistry yang hangat sepanjang pertunjukan. Langkah geraknya mantap, ekspresi wajahnya menyala, dan energinya menyebar hingga ke bangku penonton. Para penggemar pun merasakan kebanggaan melihat bagaimana Trisha berdiri sejajar dengan para kakak generasinya ✨.',
      'Yang membuat momen ini semakin spesial, shonichi Trisha bertepatan dengan STS Muthe, salah satu member yang dikenal dekat dengan banyak juniornya 💙. Dukungan dan suasana emosional yang hadir di teater menambah nilai bersejarah pada penampilan pertama Trisha di setlist Ramune. Harapannya, debut ini menjadi pijakan kuat untuk perjalanan panggung Trisha ke depannya 🌻💕',
      thanks,
    ],
  },
]

export function getArticle(slug: string): NewsArticle | undefined {
  return articles.find((a) => a.slug === slug)
}

export function relatedArticles(slug: string, count = 6): NewsArticle[] {
  const idx = articles.findIndex((a) => a.slug === slug)
  const ordered = [...articles.slice(idx + 1), ...articles.slice(0, Math.max(idx, 0))]
  return ordered.filter((a) => a.slug !== slug).slice(0, count)
}
