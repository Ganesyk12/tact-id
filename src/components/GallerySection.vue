<script setup lang="ts">
import { computed, ref } from 'vue'
import { galleryCategories, galleryTotal } from '@/data/profile'

const active = ref('all')
const shown = ref(15)
const lightbox = ref<number | null>(null)

const photoList = computed(() => {
  if (active.value === 'all') {
    return Array.from({ length: galleryTotal }, (_, i) => galleryTotal - i)
  }
  const cat = galleryCategories.find((c) => c.key === active.value)
  return [...(cat?.photos ?? [])].sort((a, b) => b - a)
})

const visible = computed(() => photoList.value.slice(0, shown.value))

const tabs = computed(() => [
  { key: 'all', label: 'Semua' },
  ...galleryCategories.map((c) => ({ key: c.key, label: c.label })),
])

function setFilter(key: string) {
  active.value = key
  shown.value = 15
  lightbox.value = null
}

function open(src: number) {
  lightbox.value = src
}

function step(dir: number) {
  if (lightbox.value === null) return
  const idx = photoList.value.indexOf(lightbox.value)
  const list = photoList.value
  const next = (idx + dir + list.length) % list.length
  lightbox.value = list[next] ?? null
}

const currentSrc = computed(() => (lightbox.value ? `/images/galeri${lightbox.value}.webp` : ''))
</script>

<template>
  <div class="gallery">
    <div class="gallery__tabs">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="gallery__tab"
        :class="{ 'is-active': active === tab.key }"
        @click="setFilter(tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>

    <p class="gallery__count">Menampilkan {{ visible.length }} dari {{ photoList.length }} foto</p>

    <div class="gallery__grid">
      <button v-for="src in visible" :key="src" class="gallery__item" @click="open(src)">
        <img :src="`/images/galeri${src}.webp`" :alt="`Foto Trisha ${src}`" loading="lazy" />
      </button>
    </div>

    <div class="gallery__actions">
      <button v-if="shown < photoList.length" class="btn btn--ghost btn--sm" @click="shown += 10">
        Lihat Lebih Banyak
      </button>
      <button v-if="shown > 15" class="btn btn--ghost btn--sm" @click="shown = 15">
        Lihat Lebih Sedikit
      </button>
    </div>

    <teleport to="body">
      <div v-if="lightbox" class="lightbox" @click.self="lightbox = null">
        <button class="lightbox__close" aria-label="Tutup" @click="lightbox = null">×</button>
        <button class="lightbox__nav lightbox__nav--prev" aria-label="Sebelumnya" @click="step(-1)">
          ‹
        </button>
        <img :src="currentSrc" alt="Foto Trisha" />
        <button class="lightbox__nav lightbox__nav--next" aria-label="Berikutnya" @click="step(1)">
          ›
        </button>
      </div>
    </teleport>
  </div>
</template>

<style scoped>
.gallery__tabs {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 18px;
}

.gallery__tab {
  padding: 10px 20px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  color: var(--muted);
  font-size: 13px;
  cursor: pointer;
  transition:
    background 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease;
}

.gallery__tab:hover {
  transform: translateY(-2px);
}

.gallery__tab.is-active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

.gallery__count {
  text-align: center;
  color: var(--muted-2);
  font-size: 13px;
  margin-bottom: 24px;
}

.gallery__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 12px;
}

.gallery__item {
  position: relative;
  aspect-ratio: 1;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--line);
  padding: 0;
  cursor: pointer;
  background: var(--surface);
}

.gallery__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.gallery__item:hover img {
  transform: scale(1.08);
}

.gallery__actions {
  display: flex;
  justify-content: center;
  gap: 14px;
  margin-top: 30px;
}

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: rgba(0, 0, 0, 0.86);
  backdrop-filter: blur(6px);
}

.lightbox img {
  max-width: 90vw;
  max-height: 82vh;
  border-radius: 12px;
  object-fit: contain;
}

.lightbox__close {
  position: fixed;
  top: 24px;
  right: 30px;
  background: none;
  border: 0;
  color: #fff;
  font-size: 40px;
  line-height: 1;
  cursor: pointer;
}

.lightbox__nav {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: 0;
  color: #fff;
  font-size: 56px;
  line-height: 1;
  cursor: pointer;
  opacity: 0.75;
}

.lightbox__nav:hover {
  opacity: 1;
}

.lightbox__nav--prev {
  left: 24px;
}

.lightbox__nav--next {
  right: 24px;
}

@media (max-width: 400px) {
  .gallery__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
