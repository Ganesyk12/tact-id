<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import TimelineWheel from '@/components/TimelineWheel.vue'
import { getEventPerformances, getRekapCategories, type EventPerformanceCard } from '@/lib/api'
import { assetUrl } from '@/lib/asset'
import { formatDateOnly, formatDateTimeShortWIB } from '@/lib/datetime'
import { hashtags, site, socials } from '@/data/site'
import { profile } from '@/data/profile'

const slide = ref(0)
const activeActivity = ref<'rekap' | 'timeline' | 'hashtag'>('rekap')
const flipped = ref<number[]>([])

const eventCards = ref<EventPerformanceCard[]>([])
const eventsLoading = ref(true)
const eventsError = ref<string | null>(null)

// Jumlah show dihitung dari performances kategori "show" (category_id = 4).
const showCount = ref<number | null>(null)
const showTheaterTypes = ref<{ type: string; count: number }[]>([])

const THEATER_LABELS: Record<string, string> = {
  theater: 'Theater',
  'theater-fx': 'Theater FX',
  'theater-temp': 'Theater Sementara',
}

onMounted(async () => {
  try {
    eventCards.value = await getEventPerformances()
  } catch (err) {
    eventsError.value = err instanceof Error ? err.message : 'Gagal memuat event'
  } finally {
    eventsLoading.value = false
  }

  try {
    const categories = await getRekapCategories()
    const show = categories.find((c) => c.key === 'show')
    if (show) {
      showCount.value = show.total
      showTheaterTypes.value = show.theaterTypes ?? []
    }
  } catch {
    // Biarkan nilai statis dari data profil sebagai fallback.
  }
})

/** Stat rekap: angka Show diambil live dari jumlah performance kategori show. */
const rekapStats = computed(() =>
  profile.rekap.stats.map((stat) =>
    stat.label.toLowerCase() === 'show' && showCount.value !== null
      ? { ...stat, value: showCount.value }
      : stat,
  ),
)

/** Rincian Show per jenis teater, mis. "Theater 120 · FX 60 · Sementara 34". */
const theaterBreakdown = computed(() =>
  showTheaterTypes.value
    .filter((t) => t.count > 0)
    .map((t) => `${THEATER_LABELS[t.type] ?? t.type} ${t.count}`)
    .join(' · '),
)

function eventImage(card: EventPerformanceCard): string {
  return assetUrl(card.events.find((session) => session.imageUrl)?.imageUrl)
}

const timeWIB = new Intl.DateTimeFormat('id-ID', {
  timeZone: 'Asia/Jakarta',
  hour: '2-digit',
  minute: '2-digit',
})

function sessionLines(card: EventPerformanceCard): string[] {
  const sessions = card.events.filter((session) => session.startsAt)
  if (!sessions.length) {
    return [card.performedAt ? formatDateOnly(card.performedAt) : 'Jadwal menyusul']
  }

  return sessions.map((session) => {
    const start = formatDateTimeShortWIB(session.startsAt)
    const end = session.endsAt ? `– ${timeWIB.format(new Date(session.endsAt))}` : ''
    const schedule = end ? `${start} ${end}` : start
    return session.location ? `${schedule} · ${session.location}` : schedule
  })
}

/** Slide hero memakai data event: satu slide = satu tipe event (performance). */
const eventSlides = computed(() =>
  eventCards.value.map((card) => ({
    key: card.id,
    label: card.category.label,
    title: card.name ?? card.category.label,
    lines: sessionLines(card),
    image: eventImage(card) || profile.heroSlides[0]?.image || '',
  })),
)

const doubleFunfacts = computed(() => [...profile.funfacts, ...profile.funfacts])

function nextSlide() {
  const total = eventSlides.value.length
  if (!total) return
  slide.value = (slide.value + 1) % total
}

function prevSlide() {
  const total = eventSlides.value.length
  if (!total) return
  slide.value = (slide.value - 1 + total) % total
}

function toggleFlip(i: number) {
  flipped.value = flipped.value.includes(i)
    ? flipped.value.filter((x) => x !== i)
    : [...flipped.value, i]
}

function openHashtag(h: { tag: string; query?: string }) {
  window.open(
    `https://x.com/search?q=${encodeURIComponent(h.query ?? h.tag)}&src=typed_query&f=top`,
    '_blank',
    'noopener',
  )
}
</script>

<template>
  <main class="about page">
    <div class="container">
      <header class="about__head">
        <p class="eyebrow">About Trisha</p>
        <h1 class="about__title">{{ profile.name }}</h1>
        <div class="about__meta">
          <span class="chip">{{ profile.generation }}</span>
          <span class="chip">{{ site.team }}</span>
        </div>
      </header>
    </div>

    <!-- ================= HERO SLIDER (EVENT) ================= -->
    <section class="slider container">
      <p v-if="eventsLoading" class="slider__state">Memuat event…</p>
      <p v-else-if="eventsError" class="slider__state">
        {{ eventsError }} — coba muat ulang halaman.
      </p>
      <p v-else-if="!eventSlides.length" class="slider__state">
        Belum ada event yang dipublikasikan.
      </p>

      <template v-else>
        <div class="slider__viewport">
          <article
            v-for="(s, i) in eventSlides"
            :key="s.key"
            class="slider__slide"
            :class="{ 'is-active': slide === i }"
          >
            <div class="slider__text">
              <span class="slider__label">{{ s.label }}</span>
              <h2>{{ s.title }}</h2>
              <p v-for="line in s.lines" :key="line">{{ line }}</p>
            </div>
            <div class="slider__image">
              <img :src="s.image" :alt="s.title" loading="lazy" />
            </div>
          </article>
        </div>

        <div class="slider__controls">
          <button
            type="button"
            class="slider__arrow"
            aria-label="Slide sebelumnya"
            @click="prevSlide"
          >
            ‹
          </button>
          <div class="slider__dots">
            <button
              v-for="(s, i) in eventSlides"
              :key="s.key"
              type="button"
              class="slider__dot"
              :class="{ 'is-active': slide === i }"
              :aria-label="`Slide ${i + 1}`"
              :aria-current="slide === i"
              @click="slide = i"
            />
          </div>
          <button
            type="button"
            class="slider__arrow"
            aria-label="Slide berikutnya"
            @click="nextSlide"
          >
            ›
          </button>
        </div>
      </template>
    </section>

    <!-- ================= BIO ================= -->
    <section class="section container">
      <div class="bio">
        <div class="bio__text">
          <p v-for="(p, i) in profile.bio" :key="i">{{ p }}</p>

          <div class="bio__socials">
            <a
              v-for="s in socials"
              :key="s.label"
              :href="s.url"
              target="_blank"
              rel="noopener"
              :title="s.label"
              :aria-label="s.label"
            >
              <img :src="s.icon" :alt="s.label" loading="lazy" />
            </a>
          </div>
        </div>

        <div class="bio__aside">
          <img :src="'/images/sectionabout1.webp'" alt="Trisha jual balon" loading="lazy" />
          <div class="bio__cta">
            <h2>Kakak mau balon dari aku?</h2>
            <RouterLink class="btn btn--primary" to="/game/balon">MAUUU!!!</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= FUNFACTS ================= -->
    <section class="funfacts">
      <div class="funfacts__track">
        <span v-for="(fact, i) in doubleFunfacts" :key="i" class="chip">{{ fact }}</span>
      </div>
    </section>

    <!-- ================= JOURNEY ================= -->
    <section class="section container">
      <header class="section-head section-head--center">
        <p class="eyebrow">Member Journey</p>
        <h2 class="section-title">Perjalanan <span>Trisha</span></h2>
      </header>

      <div class="journey">
        <article v-for="(j, i) in profile.journey" :key="i" class="journey__card">
          <div class="journey__frame">
            <img :src="j.image" :alt="j.title" loading="lazy" />
          </div>
          <div class="journey__caption">
            <span class="journey__year">{{ j.year }}</span>
            <h3>{{ j.title }}</h3>
            <p>{{ j.text }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- ================= VIDEO ================= -->
    <section class="section container">
      <div class="video">
        <iframe
          :src="`https://www.youtube.com/embed/${profile.aboutVideo}`"
          :title="`Video ${profile.nickname}`"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="
            accelerometer;
            autoplay;
            clipboard-write;
            encrypted-media;
            gyroscope;
            picture-in-picture;
            web-share;
          "
          allowfullscreen
        />
      </div>
    </section>

    <!-- ================= ACTIVITIES ================= -->
    <section class="section container activities">
      <header class="section-head section-head--center">
        <p class="eyebrow">Activities</p>
        <h2 class="section-title">Trisha <span>Activities</span></h2>
        <p class="lede">Pilih salah satu aktivitas di bawah ini.</p>
      </header>

      <div class="activities__tabs">
        <button
          class="activities__tab"
          :class="{ 'is-active': activeActivity === 'rekap' }"
          @click="activeActivity = 'rekap'"
        >
          <span>📊</span> Rekap Show
        </button>
        <button
          class="activities__tab"
          :class="{ 'is-active': activeActivity === 'timeline' }"
          @click="activeActivity = 'timeline'"
        >
          <span>🕒</span> Timeline
        </button>
        <button
          class="activities__tab"
          :class="{ 'is-active': activeActivity === 'hashtag' }"
          @click="activeActivity = 'hashtag'"
        >
          <span>#️⃣</span> Hashtag
        </button>
      </div>

      <!-- REKAP -->
      <div v-if="activeActivity === 'rekap'" class="rekap">
        <div class="rekap__stats">
          <div v-for="stat in rekapStats" :key="stat.label" class="rekap__stat">
            <strong>{{ stat.value }}</strong>
            <span>{{ stat.label }}</span>
            <small
              v-if="stat.label.toLowerCase() === 'show' && theaterBreakdown"
              class="rekap__stat-detail"
              >{{ theaterBreakdown }}</small
            >
          </div>
        </div>

        <div class="rekap__cards">
          <button
            v-for="(card, i) in profile.rekap.cards"
            :key="i"
            class="flip"
            :class="{ 'is-flipped': flipped.includes(i) }"
            @click="toggleFlip(i)"
          >
            <span class="flip__inner">
              <span class="flip__face flip__front">
                <img :src="card.image" :alt="card.title" loading="lazy" />
                <span class="flip__caption">{{ card.front }}</span>
              </span>
              <span class="flip__face flip__back">
                <span class="flip__back-title">{{ card.title }}</span>
                <span v-for="d in card.details" :key="d[0]" class="flip__detail">
                  <strong>{{ d[0] }}:</strong> {{ d[1] }}
                </span>
              </span>
            </span>
          </button>
        </div>
      </div>

      <!-- TIMELINE -->
      <div v-else-if="activeActivity === 'timeline'" class="timeline">
        <TimelineWheel />
      </div>

      <!-- HASHTAG -->
      <div v-else class="hashtags">
        <button v-for="h in hashtags" :key="h.tag" class="hashtag" @click="openHashtag(h)">
          <span class="hashtag__tag">{{ h.tag }}</span>
          <span class="hashtag__desc">{{ h.desc }}</span>
        </button>
      </div>
    </section>

    <div class="container about__backwrap">
      <RouterLink class="about__back" to="/">← Kembali ke Home</RouterLink>
    </div>
  </main>
</template>

<style scoped>
.about__head {
  padding-top: 8px;
  margin-bottom: clamp(32px, 5vw, 64px);
}

.about__title {
  font-size: clamp(40px, 6vw, 92px);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.035em;
  text-transform: uppercase;
}

.about__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

/* Slider */

.slider {
  margin-bottom: clamp(40px, 6vw, 80px);
}

.slider__viewport {
  display: grid;
}

.slider__slide {
  grid-area: 1 / 1;
  width: 100%;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: clamp(20px, 4vw, 48px);
  align-items: center;
  padding: clamp(20px, 4vw, 40px);
  border-radius: 22px;
  border: 1px solid var(--line);
  background: linear-gradient(120deg, var(--bg-sky), #ffffff);
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  pointer-events: none;
  transition:
    opacity 0.45s ease,
    transform 0.45s ease,
    visibility 0.45s;
}

.slider__slide.is-active {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
  pointer-events: auto;
}

.slider__label {
  font-size: 10px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--accent);
}

.slider__text h2 {
  margin: 14px 0 16px;
  font-size: clamp(22px, 3vw, 34px);
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.slider__text p {
  font-size: 14px;
  color: var(--muted);
  line-height: 1.6;
}

.slider__image img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 16px;
  border: 1px solid var(--line);
}

.slider__controls {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  margin-top: 22px;
}

.slider__arrow {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
  transition:
    background 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease,
    transform 0.2s ease;
}

.slider__arrow:hover {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

.slider__arrow:active {
  transform: scale(0.94);
}

.slider__dots {
  display: flex;
  gap: 4px;
}

.slider__dot {
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

.slider__dot::before {
  content: '';
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: rgba(20, 38, 90, 0.28);
  transition:
    transform 0.25s ease,
    background 0.25s ease;
}

.slider__dot.is-active::before {
  background: var(--accent);
  transform: scale(1.4);
}

/* Bio */

.bio {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: clamp(32px, 5vw, 72px);
  align-items: start;
}

.bio__text p {
  color: var(--muted);
  line-height: 1.85;
  margin-bottom: 18px;
  font-size: 15px;
}

.bio__socials {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 26px;
}

.bio__socials a {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: var(--surface);
  overflow: hidden;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.bio__socials a:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: 0 10px 22px rgba(20, 38, 90, 0.14);
}

.bio__socials img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bio__aside img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 20px;
  border: 1px solid var(--line);
}

.bio__cta {
  margin-top: 20px;
  padding: 22px;
  border-radius: 18px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  text-align: center;
}

.bio__cta h2 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
}

/* Funfacts */

.funfacts {
  overflow: hidden;
  padding: 22px 0;
  border-block: 1px solid var(--line);
  background: var(--bg-soft);
}

.funfacts__track {
  display: flex;
  gap: 12px;
  width: max-content;
  animation: marquee 60s linear infinite;
}

.funfacts:hover .funfacts__track {
  animation-play-state: paused;
}

@keyframes marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

/* Journey */

.journey {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(18px, 2.5vw, 32px);
}

.journey__frame {
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--line);
  aspect-ratio: 4 / 5;
}

.journey__frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.journey__card:hover .journey__frame img {
  transform: scale(1.05);
}

.journey__caption {
  padding: 18px 4px;
}

.journey__year {
  font-size: 11px;
  letter-spacing: 0.24em;
  color: var(--accent);
}

.journey__caption h3 {
  margin: 8px 0;
  font-size: 20px;
  font-weight: 600;
}

.journey__caption p {
  color: var(--muted);
  font-size: 14px;
  line-height: 1.6;
}

/* Events */

.slider__state {
  margin-bottom: clamp(40px, 6vw, 80px);
  padding: 28px;
  border: 1px dashed var(--line);
  border-radius: 16px;
  text-align: center;
  color: var(--muted);
  background: var(--surface-2);
}

/* Video */

.video {
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--line);
  aspect-ratio: 16 / 9;
  background: #000;
}

.video iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

/* Activities */

.activities__tabs {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 36px;
}

.activities__tab {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  color: var(--muted);
  font-size: 13px;
  letter-spacing: 0.08em;
  cursor: pointer;
  transition:
    background 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease;
}

.activities__tab:hover {
  transform: translateY(-2px);
}

.activities__tab.is-active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

/* Rekap */

.rekap__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(10px, 2vw, 24px);
  max-width: 560px;
  margin: 0 auto 40px;
}

.rekap__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: clamp(12px, 2.5vw, 20px) 10px;
  border-radius: 16px;
  background: var(--surface-2);
  border: 1px solid var(--line);
  text-align: center;
}

.rekap__stat strong {
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 800;
  line-height: 1;
}

.rekap__stat span {
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}

.rekap__stat-detail {
  font-size: 10px;
  line-height: 1.4;
  color: var(--muted);
  opacity: 0.85;
}

.rekap__cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 18px;
}

.flip {
  perspective: 1000px;
  aspect-ratio: 3 / 4;
  border: 0;
  padding: 0;
  background: none;
  cursor: pointer;
}

.flip__inner {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.7s cubic-bezier(0.2, 0.7, 0.3, 1);
}

.flip.is-flipped .flip__inner {
  transform: rotateY(180deg);
}

.flip__face {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  overflow: hidden;
  backface-visibility: hidden;
  border: 1px solid var(--line);
  background: var(--surface);
}

.flip__front img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.flip__caption {
  position: absolute;
  inset: auto 0 0 0;
  padding: 18px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0));
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  white-space: pre-line;
  text-align: left;
}

.flip__back {
  transform: rotateY(180deg);
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;
  text-align: left;
  overflow-y: auto;
}

.flip__back-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 4px;
}

.flip__detail {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--muted);
}

.flip__detail strong {
  color: var(--ink);
}

/* Hashtags */

.hashtags {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}

.hashtag {
  text-align: left;
  padding: 20px;
  border-radius: 16px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  color: var(--ink);
  cursor: pointer;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease;
}

.hashtag:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
}

.hashtag__tag {
  display: block;
  font-size: 17px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 8px;
}

.hashtag__desc {
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--muted);
}

.about__backwrap {
  margin-top: 24px;
}

.about__back {
  display: inline-flex;
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--muted);
  transition: color 0.25s ease;
}

.about__back:hover {
  color: var(--accent);
}

@media (max-width: 860px) {
  .slider__slide {
    grid-template-columns: 1fr;
  }

  .bio {
    grid-template-columns: 1fr;
  }

  .journey {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .rekap__stats {
    gap: 8px;
  }

  .rekap__stat {
    padding: 12px 6px;
  }

  .rekap__stat strong {
    font-size: 24px;
  }

  .rekap__stat span {
    font-size: 9px;
    letter-spacing: 0.06em;
  }
}

@media (prefers-reduced-motion: reduce) {
  .funfacts__track {
    animation: none;
  }

  .slider__slide,
  .flip__inner {
    transition: none;
  }
}
</style>
