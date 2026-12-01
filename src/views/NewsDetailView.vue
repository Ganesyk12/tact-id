<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { fetchNewsDetail } from '@/lib/news'
import type { NewsArticle } from '@/data/news'

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))

const article = ref<NewsArticle | null>(null)
const related = ref<NewsArticle[]>([])
const loading = ref(true)

async function load() {
  loading.value = true
  const res = await fetchNewsDetail(slug.value)
  article.value = res?.article ?? null
  related.value = res?.related ?? []
  loading.value = false
}

watch(slug, load, { immediate: true })
</script>

<template>
  <main class="detail page">
    <div v-if="loading" class="container detail__loading">Memuat berita…</div>

    <div v-else-if="article" class="container">
      <nav class="detail__crumb">
        <RouterLink to="/">Home</RouterLink>
        <span>›</span>
        <RouterLink to="/news">Berita Terbaru</RouterLink>
        <span>›</span>
        <span class="detail__crumb-current">{{ article.title }}</span>
      </nav>

      <div class="detail__layout">
        <article class="detail__article">
          <div class="detail__media">
            <img :src="article.image" :alt="article.title" />
          </div>

          <header class="detail__head">
            <span class="detail__tag">{{ article.tag }}</span>
            <h1>{{ article.title }}</h1>
            <div class="detail__meta">
              <span>🖋️ By TACT.id</span>
              <span>📅 {{ article.date }}</span>
            </div>
          </header>

          <div class="detail__body">
            <p v-for="(p, i) in article.body" :key="i">{{ p }}</p>
            <p class="detail__sign">— TACT.id</p>
          </div>

          <div class="detail__actions">
            <RouterLink class="btn btn--ghost btn--sm" to="/news">← Semua berita</RouterLink>
            <RouterLink class="btn btn--primary btn--sm" to="/">Kembali ke Home</RouterLink>
          </div>
        </article>

        <aside class="detail__aside">
          <h2>Berita Terbaru</h2>
          <RouterLink
            v-for="item in related"
            :key="item.slug"
            class="detail__related"
            :to="`/news/${item.slug}`"
          >
            <img :src="item.image" :alt="item.title" loading="lazy" />
            <div>
              <h3>{{ item.title }}</h3>
              <span>{{ item.date }}</span>
            </div>
          </RouterLink>
        </aside>
      </div>
    </div>

    <div v-else class="container detail__missing">
      <p class="eyebrow">404</p>
      <h1>Berita tidak ditemukan</h1>
      <p class="lede">Artikel yang kamu cari mungkin sudah dipindahkan.</p>
      <RouterLink class="btn btn--primary" to="/news">Lihat semua berita</RouterLink>
    </div>
  </main>
</template>

<style scoped>
.detail__crumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--muted-2);
  margin-bottom: clamp(24px, 4vw, 40px);
}

.detail__crumb a {
  color: var(--muted);
  text-decoration: none;
}

.detail__crumb a:hover {
  color: var(--accent);
}

.detail__crumb-current {
  color: var(--muted);
}

.detail__layout {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
  gap: clamp(32px, 5vw, 64px);
  align-items: start;
}

.detail__media {
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--surface-2);
  margin-bottom: 28px;
}

.detail__media img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}

.detail__head h1 {
  font-size: clamp(30px, 4.5vw, 52px);
  font-weight: 750;
  line-height: 1.12;
  letter-spacing: -0.03em;
  margin: 14px 0 18px;
}

.detail__tag {
  display: inline-block;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
}

.detail__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 12px;
  color: var(--muted-2);
  padding-bottom: 24px;
  border-bottom: 1px solid var(--line);
}

.detail__body {
  padding-top: 24px;
}

.detail__body p {
  font-size: 15.5px;
  line-height: 1.85;
  color: var(--muted);
  margin-bottom: 20px;
}

.detail__sign {
  color: var(--accent);
  font-style: italic;
}

.detail__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
}

.detail__aside {
  position: sticky;
  top: 100px;
}

.detail__aside h2 {
  font-size: 13px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 18px;
}

.detail__related {
  display: flex;
  gap: 14px;
  padding: 10px;
  border-radius: 14px;
  text-decoration: none;
  color: inherit;
  border: 1px solid transparent;
  transition:
    background 0.25s ease,
    border-color 0.25s ease;
}

.detail__related:hover {
  background: var(--surface-2);
  border-color: var(--line);
}

.detail__related img {
  width: 84px;
  height: 64px;
  object-fit: cover;
  border-radius: 10px;
  flex: 0 0 auto;
}

.detail__related h3 {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}

.detail__related span {
  display: block;
  margin-top: 6px;
  font-size: 11px;
  color: var(--muted-2);
}

.detail__missing {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  padding-block: 40px;
}

.detail__missing h1 {
  font-size: clamp(36px, 7vw, 80px);
  font-weight: 800;
  line-height: 1;
}

@media (max-width: 900px) {
  .detail__layout {
    grid-template-columns: 1fr;
  }

  .detail__aside {
    position: static;
  }
}
</style>
