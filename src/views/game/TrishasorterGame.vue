<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { mountGame } from '@/games/trishasorter'
import '@/assets/games/trishasorter.css'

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
      <span class="game-view__title">Trisha Sorter</span>
    </div>

    <div class="g-trishasorter">
      <!-- HEADER -->
        
      
        <!-- MAIN -->
        <main>
       <!-- FILTER SECTION -->
        <div id="filter-section">
          <h1>Welcome to Trisha Sorter!</h1>
          <p>Select filters to sort Trisha’s photos</p>
      
          <div class="filters">
            <select id="jenisFoto" class="custom-select">
              <option value="">Select Category</option>
              <option value="All Photos">All Photos</option>
              <option value="Meet and Greet">Meet and Greet</option>
              <option value="Off Air & On Air">Off Air & On Air</option>
              <option value="Trishelca">Trishelca</option>
            </select>
      
            <select id="tahunFoto" class="custom-select" disabled>
              <option value="">Select Year</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
            </select>
      
            <label class="switch disabled" id="switchWrapper">
              <input type="checkbox" id="allYear" disabled>
              <span class="slider"></span>
              <span>All Years</span>
            </label>
      
            <button id="startBtn" disabled>START SORTING!</button>
          </div>
        </div>
      
        <!-- SORTER SECTION -->
        <div id="sorter-section">
          <div class="sort-title">Choose your favorite Trisha</div>
      
          <div class="sort-container">
            <div class="card" id="card1">
              <div class="category-label"></div>
              <img src="https://via.placeholder.com/200x250" alt="Photo 1">
            </div>
            <div class="or-text">OR</div>
            <div class="card" id="card2">
              <div class="category-label"></div>
              <img src="https://via.placeholder.com/200x250" alt="Photo 2">
            </div>
          </div>
      
          <button class="tie-btn" id="tieBtn">TIE!</button>
          <button class="undo-btn" id="undoBtn">UNDO LAST PICK</button>
      
          <div class="progress-container">
            <div class="progress-label">Sort Progress: <span id="progress-text">0%</span></div>
            <div class="progress-bar"><div class="progress" id="progress-bar"></div></div>
          </div>
      
          <div class="filters" id="selected-filters"></div>
        </div>
      
        <!-- RESULT SECTION -->
        <div id="result-section">
          <h1>Your Results!</h1>
          <div id="filter-info"></div>
          <div class="ranking-top3" id="ranking-top3"></div>
          <div class="ranking-others" id="ranking-others"></div>
          <button class="restart-btn" @click="api.restartSorter()">Start a New Sort</button>
      
          <div class="result-footer" id="result-footer">
            To appreciate the photographers for capturing Trisha’s best photos, 
            please follow and like them <a href="https://x.com/rasyasyawal_/status/1972267641533550819" target="_blank">here</a>.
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
