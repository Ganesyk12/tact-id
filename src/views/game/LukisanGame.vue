<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { mountGame } from '@/games/lukisantrisha'
import '@/assets/games/lukisantrisha.css'

const api: Record<string, any> = {}
let destroy: (() => void) | undefined

// Pengganti alert() bawaan: ditampilkan sebagai modal in-game.
const alerts = ref<string[]>([])
const currentAlert = computed(() => alerts.value[0] ?? null)
function showAlert(msg: string) {
  alerts.value.push(msg)
}
function dismissAlert() {
  alerts.value.shift()
}

onMounted(() => {
  const mounted = mountGame({ alert: showAlert })
  Object.assign(api, mounted)
  destroy = mounted.__destroy
})

onUnmounted(() => {
  destroy?.()
})
</script>

<template>
  <main class="game-view">
    <div class="game-view__bar">
      <RouterLink class="game-view__back" to="/corner">← Corner</RouterLink>
      <span class="game-view__title">Lukisan Trisha 🎨</span>
    </div>

    <div class="g-lukisantrisha">
      <!-- HEADER -->
        
      
        <main>
          <!-- ====== HALAMAN AWAL ====== -->
          <div id="intro" class="intro-screen">
            <div class="speech left">Halo, Aku Trisha</div>
            <img src="/images/trisha.jpg" alt="Trisha">
            <div class="speech right">Trisha bawa kuas ajaib nih! Pikirin satu member JKT48, nanti Trisha tebak sambil melukis wajahnya!</div>
            <button id="introStartBtn">Ayo Mulai!</button>
          </div>
      
      <!-- ====== HALAMAN GAME ====== -->
      <div id="game" class="game-box hidden">
        <h1>Lukisan Trisha🎨</h1>
      
        <!-- 🔹 wadah baru: gambar + teks pertanyaan -->
      <div class="question-container">
        <img id="questionImage" src="/images/trishalukis1.jpg" alt="Trisha" class="question-img">
        
        <!-- area pertanyaan + jawaban di kanan -->
        <div class="question-content">
          <div id="question"></div>
          <div class="options" id="options">
            <button data-answer="iya">Iya</button>
            <button data-answer="tidak">Tidak</button>
            <button data-answer="tidak tahu">Tidak tahu</button>
            <button data-answer="mungkin">Mungkin</button>
            <button data-answer="mungkin tidak">Mungkin tidak</button>
          </div>
        </div>
      </div>
      
      <div id="result"></div>
      </div>
      
      <!-- 🔁 Tombol Main Lagi (awalnya disembunyikan) -->
      <div id="playAgainContainer" class="hidden">
        <button id="playAgainBtn">Main Lagi</button>
      </div>
        </main>
      
        <!-- FOOTER -->
    </div>

    <Teleport to="body">
      <div
        v-if="currentAlert"
        class="game-alert"
        role="alertdialog"
        aria-modal="true"
        @click.self="dismissAlert"
      >
        <div class="game-alert__box">
          <p class="game-alert__msg">{{ currentAlert }}</p>
          <button type="button" class="game-alert__ok" @click="dismissAlert">OK</button>
        </div>
      </div>
    </Teleport>
  </main>
</template>

<style scoped>
.game-view {
  padding-top: 96px;
  min-height: 100vh;
}

.game-view__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 var(--page-x) 24px;
}

.game-view__back {
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--muted);
}

.game-view__back:hover {
  color: var(--accent);
}

.game-view__title {
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--ink);
}

.game-alert {
  position: fixed;
  inset: 0;
  z-index: 100000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(20, 38, 90, 0.45);
  backdrop-filter: blur(4px);
}

.game-alert__box {
  width: min(420px, 90vw);
  padding: 26px 24px;
  border-radius: 18px;
  border: 1px solid var(--line);
  background: #fff;
  text-align: center;
  box-shadow: 0 24px 60px rgba(20, 38, 90, 0.28);
}

.game-alert__msg {
  color: var(--ink);
  font-size: 15px;
  line-height: 1.6;
  margin-bottom: 18px;
  white-space: pre-line;
}

.game-alert__ok {
  padding: 11px 28px;
  border: 0;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.25s ease;
}

.game-alert__ok:hover {
  background: var(--accent-strong);
}
</style>
