<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import heroVideo from '@/assets/video/trishahero.mp4'
import CountdownTimer from '@/components/CountdownTimer.vue'
import GallerySection from '@/components/GallerySection.vue'
import MessageWall from '@/components/MessageWall.vue'
import { articles } from '@/data/news'
import { profile } from '@/data/profile'
import { archivePdfs } from '@/data/corner'
import { site } from '@/data/site'

const activeArchive = ref('show')
const archiveSrc = computed(
  () => archivePdfs.find((p) => p.key === activeArchive.value)?.file ?? archivePdfs[0]!.file,
)

const calendarSrc =
  'https://calendar.google.com/calendar/embed?src=trishalandd%40gmail.com&ctz=Asia%2FJakarta&mode=MONTH'
</script>

<template>
  <main class="home">
    <!-- ================= HERO ================= -->
    <section class="hero">
      <video class="hero__video" :src="heroVideo" autoplay muted loop playsinline preload="auto" />
      <div class="hero__veil" aria-hidden="true" />
      <div class="hero__grain" aria-hidden="true" />

      <div class="hero__content">
        <p class="hero__eyebrow">{{ site.domain }} · {{ site.generation }}</p>
        <h1 class="hero__title">TRISHA</h1>
        <p class="hero__tagline">
          Selamat datang di TACT.id — rumah para penggemar Jazzlyn Trisha. Pelukis yang hadir di
          mimpi-mimpimu indahmu. One two Trishaaa!
        </p>

        <div class="hero__actions">
          <a class="btn btn--primary" href="#news">Lihat berita terbaru</a>
          <RouterLink class="btn btn--ghost" to="/about">Tentang Trisha</RouterLink>
        </div>
      </div>

      <div class="hero__footer">
        <span class="hero__caption">{{ site.member }} · {{ site.team }} · 2026</span>
        <a class="hero__scroll" href="#about" aria-label="Gulir ke tentang Trisha">
          Scroll
          <span class="hero__scroll-line" aria-hidden="true" />
        </a>
        <span class="hero__index">01 / 03</span>
      </div>
    </section>

    <!-- ================= ABOUT TEASER ================= -->
    <section id="about" class="section container">
      <div class="about-teaser">
        <div class="about-teaser__media">
          <img :src="'/images/trisha1.webp'" alt="Trisha JKT48" loading="lazy" />
        </div>

        <div class="about-teaser__body">
          <p class="eyebrow">About Trisha</p>
          <h2 class="section-title">{{ profile.name }}</h2>
          <p class="about-teaser__quote">“{{ profile.quote }}”</p>

          <div class="about-teaser__biodata">
            <div v-for="item in profile.biodata" :key="item.label" class="about-teaser__bio">
              <span>{{ item.icon }}</span>
              {{ item.label }}
            </div>
          </div>

          <RouterLink class="btn btn--ghost" to="/about">Selengkapnya →</RouterLink>
        </div>
      </div>
    </section>

    <!-- ================= NEWS ================= -->
    <section id="news" class="section container">
      <header class="section-head">
        <p class="eyebrow">Latest</p>
        <h2 class="section-title">Trisha <span>News</span></h2>
        <p class="lede">
          Kabar terbaru seputar perjalanan Trisha di JKT48, dari panggung teater sampai momen di
          luar show.
        </p>
      </header>

      <div class="news-slider">
        <RouterLink
          v-for="article in articles"
          :key="article.slug"
          class="news-card"
          :to="`/news/${article.slug}`"
        >
          <img class="news-card__img" :src="article.image" :alt="article.title" loading="lazy" />
          <div class="news-card__overlay">
            <span class="news-card__tag">{{ article.tag }}</span>
            <h3>{{ article.title }}</h3>
            <p>{{ article.excerpt }}</p>
            <span class="news-card__more">Lihat Detail →</span>
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- ================= GALLERY ================= -->
    <section class="section container">
      <header class="section-head">
        <p class="eyebrow">Gallery</p>
        <h2 class="section-title">Galeri Foto <span>Trisha</span></h2>
      </header>
      <GallerySection />
    </section>

    <!-- ================= COUNTDOWN ================= -->
    <section class="countdown-section">
      <div class="countdown-section__bg" aria-hidden="true" />
      <div class="countdown-section__inner container">
        <p class="eyebrow">Countdown</p>
        <h2 class="section-title">Ulang Tahun Trisha 🎂</h2>
        <p class="countdown-section__sub">Hitung mundur menuju 16 Februari 2027</p>
        <CountdownTimer target="2027-02-16T00:00:00+07:00" />
      </div>
    </section>

    <!-- ================= ARCHIVE ================= -->
    <section class="section container">
      <header class="section-head">
        <p class="eyebrow">Archive</p>
        <h2 class="section-title">Trisha <span>Archive</span></h2>
      </header>

      <div class="archive">
        <div class="archive__tabs">
          <button
            v-for="pdf in archivePdfs"
            :key="pdf.key"
            class="archive__tab"
            :class="{ 'is-active': activeArchive === pdf.key }"
            @click="activeArchive = pdf.key"
          >
            {{ pdf.label }}
          </button>
        </div>

        <div class="archive__frame">
          <iframe :src="archiveSrc" :title="`Arsip ${activeArchive}`" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- ================= SCHEDULE ================= -->
    <section class="section container">
      <header class="section-head">
        <p class="eyebrow">Schedule</p>
        <h2 class="section-title">Jadwal <span>Trisha</span> 📅</h2>
      </header>

      <div class="schedule">
        <iframe :src="calendarSrc" title="Kalender Schedule Trisha" loading="lazy" />
      </div>
    </section>

    <!-- ================= MESSAGE WALL ================= -->
    <section class="section container">
      <header class="section-head section-head--center">
        <p class="eyebrow">Fan Letters</p>
        <h2 class="section-title">💌 Tulis Pesan untuk <span>Trisha</span></h2>
        <p class="lede">Yuk, buat Trisha tersenyum dengan pesanmu! 🌤️</p>
      </header>
      <MessageWall />
    </section>
  </main>
</template>

<style scoped>
.home {
  background: var(--bg);
  color: var(--ink);
}

/* ---------- Hero ---------- */

.hero {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 100vh;
  min-height: 100svh;
  overflow: hidden;
  background: #000;
  isolation: isolate;
}

.hero__video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
  transform: scale(1.02);
}

.hero__veil {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(
      180deg,
      rgba(0, 0, 0, 0.62) 0%,
      rgba(0, 0, 0, 0.12) 38%,
      rgba(0, 0, 0, 0.82) 100%
    ),
    radial-gradient(90% 70% at 50% 55%, rgba(0, 0, 0, 0) 40%, rgba(0, 0, 0, 0.45) 100%);
}

.hero__grain {
  position: absolute;
  inset: 0;
  z-index: 2;
  opacity: 0.08;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.hero__content {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  width: 100%;
  max-width: 1200px;
  padding: 140px var(--page-x) 150px;
}

.hero__eyebrow {
  font-size: 11px;
  letter-spacing: 0.42em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.52);
  margin-bottom: clamp(14px, 2vw, 24px);
}

.hero__title {
  font-size: clamp(72px, 14vw, 220px);
  font-weight: 800;
  line-height: 0.82;
  letter-spacing: -0.045em;
  text-transform: uppercase;
  background-image: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.96) 0%,
    rgba(255, 255, 255, 0.72) 45%,
    rgba(255, 255, 255, 0.3) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  opacity: 0.92;
  filter: drop-shadow(0 18px 50px rgba(0, 0, 0, 0.35));
}

.hero__tagline {
  max-width: 440px;
  margin-top: clamp(20px, 3vw, 32px);
  font-size: clamp(14px, 1.3vw, 17px);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.62);
  text-shadow: 0 2px 24px rgba(0, 0, 0, 0.5);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: clamp(24px, 3.5vw, 40px);
}

.hero__actions .btn--ghost {
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
  border-color: rgba(255, 255, 255, 0.4);
}

.hero__actions .btn--ghost:hover {
  background: rgba(255, 255, 255, 0.16);
  border-color: #fff;
}

.hero__footer {
  position: absolute;
  z-index: 3;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 22px var(--page-x);
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.6);
}

.hero__scroll {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
}

.hero__scroll-line {
  display: inline-block;
  width: 1px;
  height: 26px;
  background: rgba(255, 255, 255, 0.5);
  animation: scrollPulse 2s ease-in-out infinite;
  transform-origin: top;
}

@keyframes scrollPulse {
  0%,
  100% {
    transform: scaleY(0.35);
    opacity: 0.35;
  }
  50% {
    transform: scaleY(1);
    opacity: 1;
  }
}

/* ---------- About teaser ---------- */

.about-teaser {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: clamp(32px, 5vw, 80px);
  align-items: center;
}

.about-teaser__media img {
  width: 100%;
  max-width: 420px;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 20px;
  border: 1px solid var(--line);
  filter: saturate(1.05);
}

.about-teaser__quote {
  margin: 22px 0 28px;
  color: var(--muted);
  font-style: italic;
  line-height: 1.7;
  max-width: 460px;
}

.about-teaser__biodata {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 30px;
  max-width: 480px;
}

.about-teaser__bio {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--line);
  font-size: 14px;
  color: var(--ink);
}

/* ---------- News slider ---------- */

.news-slider {
  display: flex;
  gap: clamp(16px, 2vw, 24px);
  overflow-x: auto;
  padding-bottom: 16px;
  scroll-snap-type: x mandatory;
}

.news-slider::-webkit-scrollbar {
  height: 8px;
}

.news-slider::-webkit-scrollbar-thumb {
  background: rgba(20, 38, 90, 0.18);
  border-radius: 4px;
}

.news-card {
  position: relative;
  flex: 0 0 min(440px, 82vw);
  aspect-ratio: 16 / 10;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--line);
  scroll-snap-align: start;
  text-decoration: none;
  color: #fff;
  display: block;
}

.news-card__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.news-card:hover .news-card__img {
  transform: scale(1.08);
}

.news-card__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: clamp(18px, 3vw, 30px);
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.9) 0%,
    rgba(0, 0, 0, 0.5) 42%,
    rgba(0, 0, 0, 0) 78%
  );
}

.news-card__tag {
  position: absolute;
  top: 18px;
  left: 18px;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid var(--tag-border);
  background: var(--tag-bg);
  color: var(--tag-ink);
  backdrop-filter: blur(6px);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.news-card__overlay h3 {
  margin-top: 12px;
  font-size: clamp(17px, 2vw, 22px);
  font-weight: 600;
  line-height: 1.3;
}

.news-card__overlay p {
  margin-top: 8px;
  font-size: 14px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.72);
}

.news-card__more {
  margin-top: 14px;
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #cfe0fb;
}

/* ---------- Countdown ---------- */

.countdown-section {
  position: relative;
  padding: clamp(72px, 9vw, 120px) 0;
  background: var(--bg-sky);
  overflow: hidden;
  isolation: isolate;
}

.countdown-section__bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: url('/images/ultahbg.webp') center / cover no-repeat fixed;
  opacity: 0.28;
}

.countdown-section__inner {
  position: relative;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.countdown-section__sub {
  color: var(--muted);
  margin-bottom: 32px;
}

/* ---------- Archive ---------- */

.archive__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 18px;
}

.archive__tab {
  padding: 10px 22px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  color: var(--muted);
  font-size: 13px;
  cursor: pointer;
  transition:
    background 0.25s ease,
    color 0.25s ease;
}

.archive__tab.is-active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

.archive__frame {
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--surface);
}

.archive__frame iframe {
  display: block;
  width: 100%;
  height: 540px;
  border: 0;
}

/* ---------- Schedule ---------- */

.schedule {
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--surface);
}

.schedule iframe {
  display: block;
  width: 100%;
  height: 600px;
  border: 0;
}

/* ---------- shared ---------- */

.section-head--center {
  align-items: center;
  text-align: center;
}

.section-head--center .lede {
  text-align: center;
}

@media (max-width: 860px) {
  .about-teaser {
    grid-template-columns: 1fr;
  }

  .about-teaser__media img {
    max-width: 100%;
    aspect-ratio: 3 / 4;
  }
}

@media (max-width: 640px) {
  /* Mobile: kurangi "noise" di hero */
  .hero__grain {
    display: none;
  }

  .hero__veil {
    background: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0.55) 0%,
      rgba(0, 0, 0, 0.28) 42%,
      rgba(0, 0, 0, 0.86) 100%
    );
  }

  .hero__content {
    padding: 104px var(--page-x) 84px;
  }

  .hero__eyebrow {
    letter-spacing: 0.3em;
  }

  .hero__title {
    font-size: clamp(54px, 19vw, 96px);
    letter-spacing: -0.03em;
    line-height: 0.92;
  }

  .hero__tagline {
    margin-top: 18px;
    max-width: 100%;
  }

  .hero__actions {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    width: auto;
    gap: 10px;
    margin-top: 22px;
  }

  .hero__actions .btn {
    width: auto;
    padding: 11px 18px;
    font-size: 11px;
    letter-spacing: 0.12em;
  }

  /* Baris info bawah terlalu ramai di layar kecil */
  .hero__footer {
    display: none;
  }

  /* Kartu News: cukup judul + tombol, deskripsi disembunyikan */
  .news-card__overlay {
    padding: 16px 16px 18px;
  }

  .news-card__overlay p {
    display: none;
  }
}

@media (max-width: 560px) {
  .about-teaser__biodata {
    gap: 10px;
  }

  .about-teaser__bio {
    padding: 10px 12px;
    font-size: 13px;
  }

  .archive__frame iframe {
    height: 380px;
  }

  .schedule iframe {
    height: 440px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__scroll-line {
    animation: none;
  }

  .news-card__img {
    transition: none;
  }
}
</style>
