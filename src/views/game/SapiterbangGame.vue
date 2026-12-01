<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { mountGame } from '@/games/sapiterbang'
import '@/assets/games/sapiterbang.css'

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
      <span class="game-view__title">Sapi Terbang 🐄</span>
    </div>

    <div class="g-sapiterbang">
      <!-- HEADER -->
        
      
        <!-- ==== MAIN CONTENT (Game) ==== -->
        <main>
          <section id="startScreen">
            <h1>Pilih Karakter Sapi 🐄✨</h1>
            <div class="char-select">
              <img src="/images/cover_sapi1.jpg" data-sprite="/images/sapi1.png" alt="sapi1">
              <img src="/images/cover_sapi2.jpg" data-sprite="/images/sapi2.png" alt="sapi2">
              <img src="/images/cover_sapi3.jpg" data-sprite="/images/sapi3.png" alt="sapi3">
              <img src="/images/cover_sapi4.jpg" data-sprite="/images/sapi4.png" alt="sapi4">
            </div>
            <p style="margin-top:18px; color:#333; font-size:14px;">Klik karakter untuk mulai — Tap layar untuk meloncat.</p>
          </section>
      
          <div class="game-wrapper" id="gameWrapper">
            <canvas id="gameCanvas"></canvas>
            <img id="gameOverGif" src="/images/over.gif" alt="Game Over GIF" />
            <div id="deathMessage"></div>
            <div id="overlayRestart"><button id="restartBtn">🔄 Restart</button></div>
          </div>
      
          <div id="winModal" class="modal">
            <div class="card">
              <h2>🎉 Selamat! 🎉</h2>
              <p>Kamu berhasil nangkep 10 balon buat Trisha! 🎈🐄✨</p>
              <button id="closeWinBtn" style="margin-top:12px;padding:10px 16px;border-radius:8px;border:none;background:#44aa44;color:#fff;cursor:pointer;">OK</button>
            </div>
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
