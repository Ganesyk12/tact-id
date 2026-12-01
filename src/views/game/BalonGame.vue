<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { mountGame } from '@/games/balon'
import '@/assets/games/balon.css'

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
      <span class="game-view__title">Trisha Beli Balon 🎈</span>
    </div>

    <div class="g-balon">
      <!-- HEADER (exact from about12) -->
        
      
        <!-- MAIN (game content from balon29) -->
        <main class="game-page">
          <div class="game-box">
            <h2>Trisha beli balon 🎈</h2>
      
            <canvas id="gameCanvas" width="600" height="300"></canvas>
      
            <!-- Panel Info -->
            <div class="info">
              💰 Total Uang: <span id="total-money">0</span> |
              🎈 Harga Balon: <span id="balloon-price">2</span> |
              ⏱️ Penjualan/menit: <span id="sales-per-minute">0</span>
            </div>
      
            <button id="btn-sell">Jual Balon</button>
            <button id="open-shop">🛒 Shop</button>
      
            <div class="upgrades">
              <div class="upgrade">
                🌟 Balon Premium (harga jual +5, max 10x)
                <button id="buy-speaker">Beli Rp 100</button>
                <span id="premium-count">0/10</span>
              </div>
              <div class="upgrade">
                💎 Balon Limited Edition (harga jual +12, max 10x)
                <button id="buy-resep">Beli Rp 250</button>
                <span id="limited-count">0/10</span>
              </div>
              <div class="upgrade">
                📢 Pasang Iklan (+1 pelanggan otomatis/detik, max 5x)
                <button id="buy-tenda">Beli Rp 8000</button>
                <span id="ads-count">0/5</span>
              </div>
            </div>
          </div>
        </main>
      
        <!-- SHOP POPUP (from balon29) -->
        <div id="shop-popup" class="popup" aria-hidden="true">
          <div class="popup-content">
            <span id="close-shop" class="close" role="button" aria-label="Tutup">&times;</span>
            <h2>Toko</h2>
            <div id="character-shop">
              <div>
                <h3>Penjual Balon</h3>
                <div class="char-card">
                  <img src="/images/pedagang1.png" alt="pedagang1">
                  <div>Gerobak</div>
                  <button @click="api.useSeller(0)">Pakai</button>
                </div>
                <div class="char-card">
                  <img src="/images/pedagang2.png" alt="pedagang2">
                  <div>Gerobak Atap</div>
                  <button id="btn-seller2" @click="api.buySeller(1,2000)">Beli Rp 2500</button>
                </div>
                <div class="char-card">
                  <img src="/images/pedagang3.png" alt="pedagang3">
                  <div>Mobil</div>
                  <button id="btn-seller3" @click="api.buySeller(2,5000)">Beli Rp 5000</button>
                </div>
                <div class="char-card">
                  <img src="/images/pedagang4.png" alt="pedagang4">
                  <div>UFO</div>
                  <button id="btn-seller4" @click="api.buySeller(3,8000)">Beli Rp 8000</button>
                </div>
              </div>
              <div>
                <h3>Trisha</h3>
                <div id="buyer-shop"></div>
              </div>
              <div>
                <h3>Tempat Jualan</h3>
                <div id="bg-shop"></div>
              </div>
            </div>
          </div>
        </div>
      
        <!-- FOOTER (kept optional — same style as about12) -->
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
