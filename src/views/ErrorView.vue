<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { errorMeta, normalizeErrorCode } from '@/data/errors'

const route = useRoute()
const router = useRouter()

const code = computed(() => {
  const meta = route.meta.code as unknown
  if (typeof meta === 'function') {
    return normalizeErrorCode((meta as (r: typeof route) => unknown)(route))
  }
  if (meta != null) return normalizeErrorCode(meta)
  return normalizeErrorCode(route.params.code)
})

const info = computed(() => errorMeta[code.value])

const isServerError = computed(() => code.value >= 500)

function reload() {
  window.location.reload()
}
</script>

<template>
  <main class="error-page page">
    <div class="container">
      <div class="error-card">
        <p class="eyebrow">Error {{ code }}</p>

        <p class="error-card__code" aria-hidden="true">{{ code }}</p>

        <p class="error-card__emoji" aria-hidden="true">{{ info.emoji }}</p>

        <h1 class="error-card__title">{{ info.title }}</h1>
        <p class="error-card__label">{{ info.label }}</p>
        <p class="error-card__desc">{{ info.desc }}</p>

        <div class="error-card__actions">
          <RouterLink class="btn btn--primary" to="/">Kembali ke Home</RouterLink>
          <RouterLink class="btn btn--ghost" to="/corner">Ke Corner</RouterLink>
          <button v-if="isServerError" class="btn btn--ghost" type="button" @click="reload">
            Muat Ulang
          </button>
          <button v-else class="btn btn--ghost" type="button" @click="router.back()">
            Halaman Sebelumnya
          </button>
        </div>

        <nav class="error-card__links" aria-label="Tautan cepat">
          <RouterLink to="/news">News</RouterLink>
          <RouterLink to="/about">About</RouterLink>
          <RouterLink to="/corner">Corner</RouterLink>
        </nav>
      </div>
    </div>
  </main>
</template>

<style scoped>
.error-page {
  display: flex;
  align-items: center;
}

.error-card {
  position: relative;
  max-width: 720px;
  margin: 0 auto;
  padding: clamp(36px, 6vw, 72px) clamp(24px, 5vw, 64px);
  border: 1px solid var(--line);
  border-radius: 28px;
  background:
    radial-gradient(120% 120% at 100% 0%, var(--bg-soft) 0%, transparent 55%), var(--surface);
  text-align: center;
  overflow: hidden;
}

.error-card__code {
  font-size: clamp(96px, 22vw, 220px);
  font-weight: 800;
  line-height: 0.82;
  letter-spacing: -0.06em;
  color: transparent;
  background: linear-gradient(180deg, var(--accent) 0%, var(--sky) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  margin: 8px 0 4px;
}

.error-card__emoji {
  font-size: clamp(28px, 5vw, 40px);
  line-height: 1;
  margin-bottom: 14px;
}

.error-card__title {
  font-size: clamp(26px, 4.4vw, 44px);
  font-weight: 750;
  letter-spacing: -0.03em;
  line-height: 1.05;
  color: var(--ink);
}

.error-card__label {
  margin-top: 8px;
  font-size: 11px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--accent-strong);
}

.error-card__desc {
  max-width: 460px;
  margin: 18px auto 0;
  color: var(--muted);
  line-height: 1.7;
}

.error-card__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 32px;
}

.error-card__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 22px;
  margin-top: 30px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
}

.error-card__links a {
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--muted-2);
  transition: color 0.25s ease;
}

.error-card__links a:hover {
  color: var(--accent);
}

@media (max-width: 520px) {
  .error-card__actions .btn {
    width: 100%;
  }
}
</style>
