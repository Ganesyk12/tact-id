<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { fetchNewsList } from '@/lib/news'
import type { NewsArticle } from '@/data/news'

const items = ref<NewsArticle[]>([])
const loading = ref(true)
const error = ref<string | null>(null)
const page = ref(1)
const totalPages = ref(1)

async function load(next = 1) {
  loading.value = true
  error.value = null
  try {
    const res = await fetchNewsList({ page: next, limit: 9 })
    items.value = next === 1 ? res.items : [...items.value, ...res.items]
    page.value = res.meta.page
    totalPages.value = res.meta.totalPages
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat berita'
  } finally {
    loading.value = false
  }
}

onMounted(() => load(1))
</script>

<template>
  <main class="news page">
    <div class="container">
      <header class="news__head">
        <p class="eyebrow">Newsroom</p>
        <h1 class="news__title">Berita <span>Terbaru</span></h1>
        <p class="lede">Kumpulan kabar, pencapaian, dan momen Trisha bersama JKT48 Generasi 12.</p>
      </header>

      <p v-if="error" class="news__state">{{ error }}</p>

      <div v-if="items.length" class="news__grid">
        <RouterLink
          v-for="article in items"
          :key="article.slug"
          class="news-item"
          :to="`/news/${article.slug}`"
        >
          <div class="news-item__media">
            <img :src="article.image" :alt="article.title" loading="lazy" />
            <span class="news-item__tag">{{ article.tag }}</span>
          </div>
          <div class="news-item__body">
            <div class="news-item__meta">
              <span>🖋️ By TACT.id</span>
              <span>📅 {{ article.date }}</span>
            </div>
            <h2>{{ article.title }}</h2>
            <p>{{ article.excerpt }}</p>
            <span class="news-item__more">Read More →</span>
          </div>
        </RouterLink>
      </div>

      <p v-else-if="!loading" class="news__state">Belum ada berita.</p>

      <div v-if="page < totalPages" class="news__more">
        <button type="button" class="btn btn--ghost" :disabled="loading" @click="load(page + 1)">
          {{ loading ? 'Memuat…' : 'Muat lebih banyak' }}
        </button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.news__head {
  margin-bottom: clamp(32px, 5vw, 56px);
}

.news__title {
  font-size: clamp(42px, 8vw, 112px);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.045em;
  text-transform: uppercase;
  margin-bottom: 18px;
}

.news__title span {
  color: var(--accent);
}

.news__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: clamp(18px, 2.5vw, 32px);
}

.news-item {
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

.news-item:hover {
  transform: translateY(-6px);
  border-color: var(--accent);
}

.news-item__media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.news-item__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.news-item:hover .news-item__media img {
  transform: scale(1.06);
}

.news-item__tag {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid var(--tag-border);
  background: var(--tag-bg);
  color: var(--tag-ink);
  backdrop-filter: blur(6px);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.news-item__body {
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.news-item__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--muted-2);
}

.news-item__body h2 {
  font-size: 19px;
  font-weight: 650;
  line-height: 1.35;
}

.news-item__body p {
  font-size: 14px;
  line-height: 1.6;
  color: var(--muted);
}

.news-item__more {
  margin-top: 6px;
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--accent);
}

.news__state {
  color: var(--muted);
  padding: 24px 0;
}

.news__more {
  display: flex;
  justify-content: center;
  margin-top: 36px;
}
</style>
