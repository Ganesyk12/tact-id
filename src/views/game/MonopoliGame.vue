<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { mountGame } from '@/games/monopoli'
import '@/assets/games/monopoli.css'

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
      <span class="game-view__title">Monopoli Gen 12 🎲</span>
    </div>

    <div class="g-monopoli">
      <!-- HEADER -->
        
      
        <!-- MAIN CONTENT -->
        <main>
      <div id="menu">
          <h1>Pilih Mode Permainan</h1>
      
          <button id="btnCPU" class="menu-btn" @click="api.showCPU()">Lawan Komputer</button>
          <button id="btnMulti" class="menu-btn" @click="api.showMultiplayer()">Multiplayer</button>
      
          <div id="cpuOptions">
              <button class="menu-btn" @click="api.startCPU(1)">1 Komputer</button>
              <button class="menu-btn" @click="api.startCPU(2)">2 Komputer</button>
              <button class="menu-btn" @click="api.startCPU(3)">3 Komputer</button>
              <button class="menu-btn" style="background:#aaa;" @click="api.resetMenu()">Kembali</button>
          </div>
      
          <div id="multiplayerOptions">
              <button class="menu-btn" @click="api.startMultiplayer(2)">2 Pemain</button>
              <button class="menu-btn" @click="api.startMultiplayer(3)">3 Pemain</button>
              <button class="menu-btn" @click="api.startMultiplayer(4)">4 Pemain</button>
              <button class="menu-btn" style="background:#aaa;" @click="api.resetMenu()">Kembali</button>
          </div>
      </div>
      
        </main>
      
      <!-- =============== GAME WRAPPER ================== -->
      <div id="gameWrapper">
      
      <!-- BOARD -->
      <div class="board" id="board">
          <div id="diceBox">🎲🎲</div>
          <button id="rollBtn" @click="api.rollDice()">Lempar Dadu</button>
      
          <!-- HUD PLAYER (UANG, ASET, UTANG) -->
          <div class="playerHUD p1" id="hud1">
            <div class="hud-name"><span class="hud-dot" style="--hud-color:#ff7675"></span><span class="hud-name-text">Pemain 1</span></div>
            <div class="hud-stats">
              <div class="hud-stat hud-stat--money"><span class="hud-ico">💰</span><span class="hud-label">Uang</span><span class="hud-val">$1.500</span></div>
              <div class="hud-stat hud-stat--asset"><span class="hud-ico">🏠</span><span class="hud-label">Aset</span><span class="hud-val">$0</span></div>
              <div class="hud-stat hud-stat--debt is-zero"><span class="hud-ico">💸</span><span class="hud-label">Utang</span><span class="hud-val">$0</span></div>
            </div>
          </div>
          <div class="playerHUD p2" id="hud2">
            <div class="hud-name"><span class="hud-dot" style="--hud-color:#74b9ff"></span><span class="hud-name-text">Pemain 2</span></div>
            <div class="hud-stats">
              <div class="hud-stat hud-stat--money"><span class="hud-ico">💰</span><span class="hud-label">Uang</span><span class="hud-val">$1.500</span></div>
              <div class="hud-stat hud-stat--asset"><span class="hud-ico">🏠</span><span class="hud-label">Aset</span><span class="hud-val">$0</span></div>
              <div class="hud-stat hud-stat--debt is-zero"><span class="hud-ico">💸</span><span class="hud-label">Utang</span><span class="hud-val">$0</span></div>
            </div>
          </div>
          <div class="playerHUD p3" id="hud3">
            <div class="hud-name"><span class="hud-dot" style="--hud-color:#2ecc8f"></span><span class="hud-name-text">Pemain 3</span></div>
            <div class="hud-stats">
              <div class="hud-stat hud-stat--money"><span class="hud-ico">💰</span><span class="hud-label">Uang</span><span class="hud-val">$1.500</span></div>
              <div class="hud-stat hud-stat--asset"><span class="hud-ico">🏠</span><span class="hud-label">Aset</span><span class="hud-val">$0</span></div>
              <div class="hud-stat hud-stat--debt is-zero"><span class="hud-ico">💸</span><span class="hud-label">Utang</span><span class="hud-val">$0</span></div>
            </div>
          </div>
          <div class="playerHUD p4" id="hud4">
            <div class="hud-name"><span class="hud-dot" style="--hud-color:#e0b400"></span><span class="hud-name-text">Pemain 4</span></div>
            <div class="hud-stats">
              <div class="hud-stat hud-stat--money"><span class="hud-ico">💰</span><span class="hud-label">Uang</span><span class="hud-val">$1.500</span></div>
              <div class="hud-stat hud-stat--asset"><span class="hud-ico">🏠</span><span class="hud-label">Aset</span><span class="hud-val">$0</span></div>
              <div class="hud-stat hud-stat--debt is-zero"><span class="hud-ico">💸</span><span class="hud-label">Utang</span><span class="hud-val">$0</span></div>
            </div>
          </div>
      
      <!-- BOARD -->
      <div class="corner cell" style="grid-column: 1; grid-row: 1;">BEBAS<br>KELILING</div>
      
      <div class="cell property" style="grid-column: 2; grid-row: 1;">
          <div class="color-bar brown"></div>Rumah Shasa
      </div>
      
      <div class="cell" style="grid-column: 3; grid-row: 1;">Dana Umum</div>
      
      <div class="cell property" style="grid-column: 4; grid-row: 1;">
          <div class="color-bar brown"></div>FX Sudirman
      </div>
      
      <div class="cell" style="grid-column: 5; grid-row: 1;">Lombok</div>
      
      <div class="cell property" style="grid-column: 6; grid-row: 1;">
          <div class="color-bar lightblue"></div>Rumah Lana
      </div>
      
      <div class="cell property" style="grid-column: 7; grid-row: 1;">
          <div class="color-bar lightblue"></div>Rumah Moreen
      </div>
      
      <div class="cell" style="grid-column: 8; grid-row: 1;">Kesempatan</div>
      
      <div class="cell property" style="grid-column: 9; grid-row: 1;">
          <div class="color-bar lightblue"></div>Rumah Nayla
      </div>
      
      <div class="cell" style="grid-column: 10; grid-row: 1;">Raja Ampat</div>
      
      <div class="corner cell" style="grid-column: 11; grid-row: 1;">AMBIL<br>ALIH</div>
      
      <div class="cell property" style="grid-column: 1; grid-row: 2;">
          <div class="color-bar pink"></div>Rumah Kimmy
      </div>
      
      <div class="cell" style="grid-column: 1; grid-row: 3;">Kesempatan</div>
      
      <div class="cell property" style="grid-column: 1; grid-row: 4;">
          <div class="color-bar pink"></div>Rumah Erine
      </div>
      
      <div class="cell property" style="grid-column: 1; grid-row: 5;">
          <div class="color-bar pink"></div>Rumah Regie
      </div>
      
      <div class="cell" style="grid-column: 1; grid-row: 6;">Bali</div>
      
      <div class="cell property" style="grid-column: 1; grid-row: 7;">
          <div class="color-bar orange"></div>Kantor IDN
      </div>
      
      <div class="cell" style="grid-column: 1; grid-row: 8;">Bank</div>
      
      <div class="cell property" style="grid-column: 1; grid-row: 9;">
          <div class="color-bar orange"></div>Rumah Nachia
      </div>
      
      <div class="cell property" style="grid-column: 1; grid-row: 10;">
          <div class="color-bar orange"></div>Rumah Lily
      </div>
      
      <div class="corner cell" style="grid-column: 1; grid-row: 11;">PENJARA</div>
      
      <div class="cell property" style="grid-column: 2; grid-row: 11;">
          <div class="color-bar red"></div>Rumah Levi
      </div>
      
      <div class="cell" style="grid-column: 3; grid-row: 11;">Kesempatan</div>
      
      <div class="cell property" style="grid-column: 4; grid-row: 11;">
          <div class="color-bar red"></div>Teater JKT48
      </div>
      
      <div class="cell property" style="grid-column: 5; grid-row: 11;">
          <div class="color-bar red"></div>Rumah Ribka
      </div>
      
      <div class="cell" style="grid-column: 6; grid-row: 11;">Pajak Jalan</div>
      
      <div class="cell property" style="grid-column: 7; grid-row: 11;">
          <div class="color-bar yellow"></div>Rumah Fritzy
      </div>
      
      <div class="cell property" style="grid-column: 8; grid-row: 11;">
          <div class="color-bar yellow"></div>Indonesia Arena
      </div>
      
      <div class="cell" style="grid-column: 9; grid-row: 11;">Dana Umum</div>
      
      <div class="cell property" style="grid-column: 10; grid-row: 11;">
          <div class="color-bar yellow"></div>Rumah Aralie
      </div>
      
      <div class="corner cell" style="grid-column: 11; grid-row: 11;">GO</div>
      
      <div class="cell property" style="grid-column: 11; grid-row: 10;">
          <div class="color-bar green"></div>Rumah Oline
      </div>
      
      <div class="cell property" style="grid-column: 11; grid-row: 9;">
          <div class="color-bar green"></div>Ice BSD
      </div>
      
      <div class="cell" style="grid-column: 11; grid-row: 8;">Kesempatan</div>
      
      <div class="cell property" style="grid-column: 11; grid-row: 7;">
          <div class="color-bar green"></div>Rumah Nala
      </div>
      
      <div class="cell property" style="grid-column: 11; grid-row: 6;">
          <div class="color-bar darkblue"></div>Rumah Delynn
      </div>
      
      <div class="cell property" style="grid-column: 11; grid-row: 5;">
          <div class="color-bar darkblue"></div>Rumah Trisha
      </div>
      
      <div class="cell" style="grid-column: 11; grid-row: 4;">Dana Umum</div>
      
      <div class="cell" style="grid-column: 11; grid-row: 3;">Hadiah Pajak</div>
      
      <div class="cell" style="grid-column: 11; grid-row: 2;">Pantai Parangtritis</div>
      
      </div>
      
      <!-- ===================== POPUP BELI ===================== -->
      <div id="buyPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999;
          width:260px; text-align:center;">
          <h3 id="buyTitle">Beli Properti?</h3>
          <p id="buyPrice"></p>
          <button @click="api.confirmBuy()">Beli</button>
          <button @click="api.closeBuyPopup()">Lewati</button>
      </div>
      
          <!-- 🔥 PANEL UANG/ASET/UTANG DI DALAM BOARD -->
          <div id="financePanel"></div>
      
      <!-- ===================== POPUP TEATER ===================== -->
      <div id="theaterPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999;
          width:280px; text-align:center;">
          
          <h3 style="margin-bottom:10px;">Pilih Aktivitas di Theater JKT48</h3>
          <p style="font-size:14px; margin-bottom:15px;">
              Mau pilih aktivitas apa?
          </p>
      
          <button @click="api.theaterAction('show')" style="margin:5px;">Nonton Show ($200)</button><br>
          <button @click="api.theaterAction('roulette')" style="margin:5px;">2s Roulette ($100)</button><br>
          <button @click="api.theaterAction('gift')" style="margin:5px;">Gift ($50)</button><br><br>
      
          <button @click="api.closeTheaterPopup()" style="background:#aaa; padding:6px 15px;">Tutup</button>
      </div>
      
      <!-- ===================== POPUP ICE BSD ===================== -->
      <div id="icePopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999;
          width:280px; text-align:center;">
      
          <h3 style="margin-bottom:10px;">Aktivitas di ICE BSD</h3>
          <p style="font-size:14px; margin-bottom:15px;">
              Mau pilih aktivitas apa?
          </p>
      
          <button @click="api.iceAction('pp')" style="margin:5px;">Beli Photopack ($80)</button><br>
          <button @click="api.iceAction('shirt')" style="margin:5px;">T-Shirt ($150)</button><br>
          <button @click="api.iceAction('lanyard')" style="margin:5px;">Lanyard ($45)</button><br>
          <button @click="api.iceAction('card')" style="margin:5px;">Card Holder ($50)</button><br>
          <button @click="api.iceAction('mng')" style="margin:5px;">Meet & Greet ($50)</button><br>
          <button @click="api.iceAction('2s')" style="margin:5px;">2s ($180)</button><br><br>
      
          <button @click="api.closeIcePopup()" style="background:#aaa; padding:6px 15px;">Tutup</button>
      </div>
      
      <!-- ===================== POPUP KANTOR IDN ===================== -->
      <div id="idnPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999;
          width:280px; text-align:center;">
      
          <h3 style="margin-bottom:10px;">Aktivitas di Kantor IDN</h3>
          <p style="font-size:14px; margin-bottom:15px;">
              Mau nonton live apa?
          </p>
      
          <button @click="api.idnAction('main')" style="margin:5px;">Live teman main ($80)</button><br>
          <button @click="api.idnAction('makan')" style="margin:5px;">Live teman makan ($80)</button><br>
          <button @click="api.idnAction('masak')" style="margin:5px;">Live teman masak ($80)</button><br><br>
      
          <button @click="api.closeIdnPopup()" style="background:#aaa; padding:6px 15px;">Tutup</button>
      </div>
      
      <!-- ===================== POPUP INDONESIA ARENA ===================== -->
      <div id="arenaPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999;
          width:280px; text-align:center;">
      
          <h3 style="margin-bottom:10px;">Indonesia Arena</h3>
          <p style="font-size:14px; margin-bottom:15px;">
              Mau nonton konser JKT48 dimana?
          </p>
      
          <button @click="api.arenaAction('vip')" style="margin:5px;">VIP ($480)</button><br>
          <button @click="api.arenaAction('festival')" style="margin:5px;">Festival ($55)</button><br>
          <button @click="api.arenaAction('seating')" style="margin:5px;">Seating ($65)</button><br><br>
      
          <button @click="api.closeArenaPopup()" style="background:#aaa; padding:6px 15px;">Tutup</button>
      </div>
      
      <!-- ===================== POPUP PENJARA ===================== -->
      <div id="jailPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px; text-align:center;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999; width:320px;">
      
          <h3 style="margin-top:0;">🚔 Kamu di Penjara 🚔</h3>
          <p id="jailDesc" style="font-size:14px;">Sisa menunggu: <b>3</b> ronde</p>
      
          <div style="margin-top:10px;">
              <button @click="api.jailPay()">Bayar $100</button>
              <button @click="api.jailRollDouble()">Coba Lempar Double</button>
              <button @click="api.jailWaitTurn()">Tunggu Ronde</button>
              <button id="useJailCardBtn" @click="api.useJailCard()" style="display:none;">
                  Gunakan Kartu Bebas Penjara
              </button>
          </div>
      </div>
      
      <!-- ===================== POPUP FX SUDIRMAN ===================== -->
      <div id="fxPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999;
          width:280px; text-align:center;">
      
          <h3 style="margin-bottom:10px;">FX Sudirman</h3>
          <p style="font-size:14px; margin-bottom:15px;">
              Mau pilih aktivitas apa?
          </p>
      
          <button @click="api.fxAction('climb')" style="margin:5px;">Climbing ($100)</button><br>
          <button @click="api.fxAction('pokemon')" style="margin:5px;">Main Pokemon ($100)</button><br>
          <button @click="api.fxAction('yoga')" style="margin:5px;">Ikut Yoga ($150)</button><br>
          <button @click="api.fxAction('belanja')" style="margin:5px;">Belanja ($200)</button><br>
          <button @click="api.fxAction('makan')" style="margin:5px;">Makan ($100)</button><br>
          <button @click="api.fxAction('wajah')" style="margin:5px;">Perawatan Wajah ($200)</button><br>
          <button @click="api.fxAction('gym')" style="margin:5px;">Gym ($150)</button><br><br>
      
          <button @click="api.closeFxPopup()" style="background:#aaa; padding:6px 15px;">Tutup</button>
      </div>
      
      <!-- ===================== POPUP BANK ===================== -->
      <div id="bankPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999;
          width:300px; text-align:center;">
      
          <!-- LANGKAH 1: MENU UTAMA -->
          <div id="bankStep1">
              <h3>Bank</h3>
              <p>Pilih layanan:</p>
              <button @click="api.showLoanOptions()" style="margin:5px;">💰 Minjam Uang</button><br>
              <button @click="api.showDebtOptions()" style="margin:5px;">💸 Bayar Utang</button><br><br>
              <button @click="api.closeBankPopup()" style="background:#aaa;">Tutup</button>
          </div>
      
          <!-- LANGKAH 2: PINJAM UANG -->
          <div id="bankLoanOptions" style="display:none;">
              <h3>Pinjam Uang</h3>
              <button @click="api.bankLoan(250)" style="margin:5px;">$250</button><br>
              <button @click="api.bankLoan(500)" style="margin:5px;">$500</button><br>
              <button @click="api.bankLoan(750)" style="margin:5px;">$750</button><br>
              <button @click="api.bankLoan(1000)" style="margin:5px;">$1000</button><br><br>
              <button @click="api.backToBankStep1()" style="background:#aaa;">⬅ Kembali</button>
          </div>
      
          <!-- LANGKAH 2: BAYAR UTANG -->
          <div id="bankDebtOptions" style="display:none;">
              <h3>Bayar Utang</h3>
              <button id="pay250" @click="api.payDebt(250)" style="margin:5px;">Bayar $250</button><br>
              <button id="pay500" @click="api.payDebt(500)" style="margin:5px;">Bayar $500</button><br>
              <button id="pay750" @click="api.payDebt(750)" style="margin:5px;">Bayar $750</button><br>
              <button id="pay1000" @click="api.payDebt(1000)" style="margin:5px;">Bayar $1000</button><br><br>
              <button @click="api.backToBankStep1()" style="background:#aaa;">⬅ Kembali</button>
          </div>
      </div>
      
      <!-- ===================== POPUP PAJAK JALAN ===================== -->
      <div id="taxPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999;
          width:260px; text-align:center;">
      
          <h3>Pajak Jalan</h3>
          <p style="font-size:14px; margin-bottom:15px;">
              Kamu wajib membayar pajak sebesar <b>$200</b>
          </p>
      
          <button @click="api.payTax()" style="background:#e74c3c; color:white; padding:6px 15px;">
              Bayar Pajak
          </button>
      </div>
      
      <!-- ===================== POPUP HADIAH PAJAK ===================== -->
      <div id="giftTaxPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999;
          width:260px; text-align:center;">
      
          <h3>Hadiah Pajak</h3>
          <p style="font-size:14px; margin-bottom:15px;">
              Kamu mendapat hadiah pajak sebesar <b>$100</b>!
          </p>
      
          <button @click="api.claimTaxGift()" style="background:#27ae60; color:white; padding:6px 15px;">
              Ambil Hadiah
          </button>
      </div>
      
      <!-- ===================== POPUP BEBAS KELILING ===================== -->
      <div id="freeMovePopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999;
          width:300px; text-align:center; max-height:80vh; overflow-y:auto;">
      
          <h3>Pilih Tujuan Bebas Keliling</h3>
          <p style="font-size:14px;">Pilih lokasi tujuan:</p>
      
          <div id="freeMoveOptions"></div>
      
          <br>
          <button @click="api.closeFreeMovePopup()" style="background:#aaa;">Batal</button>
      
      </div>
      
      <!-- ===================== POPUP DANA UMUM ===================== -->
      <div id="danaUmumPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px; text-align:center;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999; width:320px;">
      
          <h3>Dana Umum</h3>
          <p id="danaUmumText" style="font-size:14px;"></p>
          <button @click="api.closeDanaUmumPopup()">OK</button>
      </div>
      
      <!-- ===================== POPUP KESIMPATAN ===================== -->
      <div id="kesempatanPopup" style="
          position:fixed; 
          top:50%; 
          left:50%; 
          transform:translate(-50%,-50%);
          background:white; 
          padding:20px; 
          border-radius:12px; 
          text-align:center;
          box-shadow:0 0 20px rgba(0,0,0,0.3); 
          display:none; 
          z-index:9999; 
          width:320px;">
          
          <h3>Kesempatan</h3>
          <p id="kesempatanText" style="font-size:14px;"></p>
          <button @click="api.closeKesempatanPopup()">OK</button>
      </div>
      
      <!-- ===================== POPUP DENDA SEWA ===================== -->
      <div id="rentPopup" style="
          position:fixed; 
          top:50%; 
          left:50%; 
          transform:translate(-50%,-50%);
          background:white; 
          padding:20px; 
          border-radius:12px; 
          text-align:center;
          box-shadow:0 0 20px rgba(0,0,0,0.3); 
          display:none; 
          z-index:9999; 
          width:300px;">
          
          <h3>Denda Sewa</h3>
          <p id="rentPopupText" style="font-size:14px;"></p>
      
          <button @click="api.payRentFine()" style="background:#e74c3c; color:white; padding:6px 15px;">
              Bayar Denda
          </button>
      </div>
      
      <!-- POPUP AMBIL ALIH -->
      <div id="takeoverPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px; text-align:center;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999;">
          
          <h3>Ambil Alih Properti</h3>
          <p id="takeoverText"></p>
      
          <button @click="api.confirmTakeover()">Ambil Alih</button>
          <button @click="api.skipTakeover()">Lewati</button>
      </div>
      
      <!-- POPUP PILIH ASET UNTUK DIAMBIL ALIH -->
      <div id="stealPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px; text-align:center;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999; width:300px;">
          
          <h3>Ambil Alih Aset</h3>
          <p>Pilih properti lawan yang ingin kamu ambil:</p>
      
          <div id="stealOptions" style="margin-top:10px;"></div>
      
          <button @click="api.closeStealPopup()" style="margin-top:10px; background:#aaa;">Batal</button>
      </div>
      
      <div id="sellAssetPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:15px; z-index:9999;
          display:none; text-align:center; width:300px;">
          
          <h3>Uang Tidak Cukup</h3>
          <p>Jual aset untuk melanjutkan</p>
      
          <div id="assetList"></div>
      
          <button @click="api.closeSellAssetPopup()">Batal</button>
      </div>
      
      <!-- ===================== POPUP PILIH SHOW ===================== -->
      <div id="showSelectPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:9999;
          width:280px; text-align:center;">
          
          <h3>Pilih Show yang Ingin Ditonton</h3>
          <button @click="api.playShow('pajama')" style="margin:5px;">Pajama Drive</button><br>
          <button @click="api.playShow('aitakatta')" style="margin:5px;">Aitakatta</button><br><br>
      
          <button @click="api.closeShowSelectPopup()" style="background:#aaa;">Tutup</button>
      </div>
      
      <!-- ===================== POPUP PEMUTAR VIDEO ===================== -->
      <div id="videoPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:15px; border-radius:12px;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; z-index:10000;
          width:90%; max-width:600px; text-align:center;">
      
          <h3 style="margin-bottom:10px;">Menonton Show</h3>
      
          <div style="width:100%;aspect-ratio:16/9;">
              <iframe id="videoFrame" width="100%" height="100%" 
                  src="" title="YouTube video player"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen></iframe>
          </div>
      
          <br>
          <button @click="api.closeVideoPopup()" style="padding:6px 15px; background:#e74c3c; color:white;">
              Tutup Video
          </button>
      </div>
      
      <!-- ===================== POPUP 2S ROULETTE ===================== -->
      <div id="roulettePopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:20px; border-radius:12px; text-align:center;
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; width:300px; z-index:9999;">
          
          <h3>2S Roulette Gen 12</h3>
          <p>Pencet tombol untuk mengacak member!</p>
      
          <button @click="api.spinRoulette()" style="padding:8px 15px;">🎰 Roullete!</button><br><br>
      
          <button @click="api.closeRoulettePopup()" style="background:#aaa;">Tutup</button>
      </div>
      
      <!-- ===================== POPUP 2S RESULT (KAMERA + FOTO + CAPTURE) ===================== -->
      <div id="rouletteResultPopup" style="
          position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
          background:white; padding:15px; border-radius:12px; 
          box-shadow:0 0 20px rgba(0,0,0,0.3); display:none; 
          width:90%; max-width:700px; z-index:10000;">
      
          <h3 id="rouletteResultName" style="text-align:center; margin-bottom:10px;"></h3>
      
          <div id="rouletteCaptureStage" class="roulette-capture-stage">
              <!-- Kamera -->
              <div class="roulette-shot">
                  <video id="cameraPreview" autoplay playsinline></video>
                  <span class="roulette-shot__tag">Kamu</span>
              </div>
      
              <!-- Foto member -->
              <div class="roulette-shot">
                  <img id="memberPhoto" src="" alt="Foto member">
                  <span class="roulette-shot__tag">Member</span>
              </div>
          </div>
      
          <img id="rouletteCapturePreview" class="roulette-capture-preview" alt="Hasil capture 2S Roulette" />
      
          <div class="roulette-actions">
              <button type="button" class="roulette-btn roulette-btn--capture" @click="api.captureRoulettePhoto()">📸 Capture</button>
              <button type="button" class="roulette-btn roulette-btn--ghost" id="rouletteRetakeBtn" style="display:none;" @click="api.retakeRoulettePhoto()">🔄 Ulangi</button>
              <button type="button" class="roulette-btn roulette-btn--ghost" id="rouletteDownloadBtn" disabled @click="api.downloadRoulettePhoto()">⬇️ Unduh</button>
              <button type="button" class="roulette-btn roulette-btn--close" @click="api.closeRouletteResult()">Tutup</button>
          </div>
      </div>
      
      <!-- ===================== POPUP VIDEO YOUTUBE ===================== -->
      <div id="videoPopup" style="
          position: fixed;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          background: white;
          padding: 15px;
          border-radius: 12px;
          box-shadow: 0 0 20px rgba(0,0,0,0.3);
          display: none;
          z-index: 99999;
          width: 90%;
          max-width: 600px;
          text-align: center;
      ">
          <h3 style="margin-bottom:10px;">Live Streaming</h3>
      
          <div style="width:100%; aspect-ratio:16/9; background:#000;">
              <iframe id="videoFrame"
                  width="100%" height="100%"
                  src=""
                  frameborder="0"
                  allow="autoplay; encrypted-media"
                  allowfullscreen>
              </iframe>
          </div>
      
          <br>
      
          <button @click="api.closeVideoPopup()" 
              style="padding:8px 20px; background:#e74c3c; color:white; border-radius:8px;">
              Tutup
          </button>
      </div>
      
      <!-- ===================== POPUP PILIH VIDEO MAIN ===================== -->
      <div id="idnMainSelect" style="
          position: fixed;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          background: white;
          padding: 15px 20px;
          border-radius: 12px;
          box-shadow: 0 0 20px rgba(0,0,0,0.3);
          display: none;
          z-index: 99999;
          text-align: center;
      ">
          <h3>Pilih Video Main</h3>
          <button @click="api.playIdn('main')" style="margin-top:10px;">Tonton</button><br><br>
          <button @click="api.closeIdnMainSelect()">Tutup</button>
      </div>
      
      <div id="idnMakanSelect" style="
          position: fixed;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          background: white;
          padding: 15px 20px;
          border-radius: 12px;
          box-shadow: 0 0 20px rgba(0,0,0,0.3);
          display: none;
          z-index: 99999;
          text-align: center;
      ">
          <h3>Pilih Video Makan</h3>
          <button @click="api.playIdn('makan')" style="margin-top:10px;">Tonton</button><br><br>
          <button @click="api.closeIdnMakanSelect()">Tutup</button>
      </div>
      
      <div id="idnMasakSelect" style="
          position: fixed;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          background: white;
          padding: 15px 20px;
          border-radius: 12px;
          box-shadow: 0 0 20px rgba(0,0,0,0.3);
          display: none;
          z-index: 99999;
          text-align: center;
      ">
          <h3>Pilih Video Masak</h3>
          <button @click="api.playIdn('masak')" style="margin-top:10px;">Tonton</button><br><br>
          <button @click="api.closeIdnMasakSelect()">Tutup</button>
      </div>
      
      <!-- ===================== POPUP PILIH MEMBER ===================== -->
      <div id="popupPilihMember" style="
          position: fixed;
          inset: 0;
          display: none;
          align-items: center;
          justify-content: center;
          background: rgba(0,0,0,0.65);
          z-index: 99999;
      ">
          <div style="
              background: #fff;
              padding: 20px;
              border-radius: 14px;
              width: 90%;
              max-width: 420px;
              text-align: center;
          ">
              <h2>Pilih Member Untuk 2S</h2>
              <p style="margin-top:-5px; margin-bottom:15px;">ICE BSD</p>
      
              <select id="memberSelect" style="
                  width: 100%;
                  padding: 10px;
                  border-radius: 8px;
                  margin-bottom: 18px;
                  font-size: 16px;
              ">
                  <option value="" disabled selected>Pilih Member…</option>
                  <option>Aralie</option>
                  <option>Lily</option>
                  <option>Delynn</option>
                  <option>Trisha</option>
                  <option>Moreen</option>
                  <option>Shasa</option>
                  <option>Erine</option>
                  <option>Oline</option>
                  <option>Kimmy</option>
                  <option>Regie</option>
                  <option>Lana</option>
                  <option>Nala</option>
                  <option>Nachia</option>
                  <option>Fritzy</option>
                  <option>Ribka</option>
                  <option>Levi</option>
                  <option>Nayla</option>
              </select>
      
              <button @click="api.tampil2SMember()" style="
                  padding:10px 22px;
                  background:#3498db;
                  color:white;
                  border-radius:8px;
                  font-size:16px;
              ">Lihat 2S</button>
          </div>
      </div>
      
      </div>
      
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
