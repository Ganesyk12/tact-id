<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { books, games, videos } from '@/data/corner'
</script>

<template>
  <main class="corner page">
    <div class="container">
      <header class="corner__head">
        <p class="eyebrow">Corner</p>
        <h1 class="corner__title">Trisha <span>Corner</span></h1>
        <p class="lede">
          Ruang bermain dan tontonan untuk para penggemar Trisha. Mainkan game, tonton TrishaTube,
          dan baca TrishaBook.
        </p>
      </header>

      <!-- GAMES -->
      <section class="section--tight">
        <header class="section-head">
          <p class="eyebrow">Games</p>
          <h2 class="section-title">Trisha<span>Game</span></h2>
        </header>

        <div class="games">
          <RouterLink
            v-for="game in games"
            :key="game.title"
            class="game"
            :to="game.href"
          >
            <div class="game__media">
              <img :src="game.image" :alt="game.title" loading="lazy" />
            </div>
            <div class="game__body">
              <h3>{{ game.title }}</h3>
              <p>{{ game.desc }}</p>
              <span class="game__play">🎮 Mainkan</span>
            </div>
          </RouterLink>
        </div>
      </section>

      <!-- TRISHATUBE -->
      <section class="section--tight">
        <header class="section-head">
          <p class="eyebrow">Watch</p>
          <h2 class="section-title">Trisha<span>Tube</span></h2>
        </header>

        <div class="videos">
          <div v-for="id in videos" :key="id" class="video-card">
            <iframe
              :src="`https://www.youtube.com/embed/${id}`"
              :title="`TrishaTube ${id}`"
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
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <!-- TRISHABOOK -->
      <section class="section--tight">
        <header class="section-head">
          <p class="eyebrow">Read</p>
          <h2 class="section-title">Trisha<span>Book</span></h2>
        </header>

        <div class="books">
          <a
            v-for="(book, i) in books"
            :key="book.image"
            class="book"
            :href="book.url"
            target="_blank"
            rel="noopener"
          >
            <img :src="book.image" :alt="`TrishaBook ${i + 1}`" loading="lazy" />
          </a>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.corner__head {
  margin-bottom: clamp(24px, 4vw, 48px);
}

.corner__title {
  font-size: clamp(42px, 8vw, 112px);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.045em;
  text-transform: uppercase;
  margin-bottom: 18px;
}

.corner__title span {
  color: var(--accent);
}

.section-title span {
  color: var(--accent);
}

.games {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: clamp(16px, 2.5vw, 28px);
}

.game {
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--surface);
  text-decoration: none;
  color: inherit;
  transition:
    transform 0.35s ease,
    border-color 0.35s ease;
}

.game:hover {
  transform: translateY(-6px);
  border-color: var(--accent);
}

.game__media {
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.game__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.game:hover .game__media img {
  transform: scale(1.06);
}

.game__body {
  padding: 20px;
}

.game__body h3 {
  font-size: 18px;
  font-weight: 650;
  margin-bottom: 8px;
}

.game__body p {
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--muted);
  margin-bottom: 16px;
}

.game__play {
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--accent);
}

.videos {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  padding-bottom: 16px;
}

.videos::-webkit-scrollbar {
  height: 8px;
}

.videos::-webkit-scrollbar-thumb {
  background: rgba(20, 38, 90, 0.18);
  border-radius: 4px;
}

.video-card {
  flex: 0 0 min(360px, 82vw);
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: #000;
}

.video-card iframe {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 0;
}

.books {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: clamp(20px, 4vw, 40px);
  max-width: 1000px;
}

.book {
  display: block;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid var(--line);
  transition:
    transform 0.35s ease,
    border-color 0.35s ease;
}

.book:hover {
  transform: translateY(-6px);
  border-color: var(--accent);
}

.book img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
</style>
