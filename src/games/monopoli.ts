
// @ts-nocheck
/* Auto-generated from monopoli.html — jangan diedit manual, regenerate via scripts. */

// URL publik situs untuk teks di gambar capture. Sumber: env `VITE_PUBLIC_URL`
// (atau `PUBLIC_URL` yang di-map lewat vite.config.ts). Kalau kosong, pakai
// origin saat runtime.
const PUBLIC_BASE = String(
  import.meta.env.VITE_PUBLIC_URL || import.meta.env.PUBLIC_URL || '',
).replace(/\/+$/, '')

function publicShareHost(): string {
  const base = PUBLIC_BASE || (typeof window !== 'undefined' ? window.location.origin : '')
  return base.replace(/^https?:\/\//, '').replace(/\/+$/, '')
}

export function mountGame(handlers: Record<string, any> = {}): Record<string, any> {
  const __ivs = new Set()
  const __rafs = new Set()
  const __audios = []
  const __wins = []
  const __docs = []
  const __iv = (fn, ms) => { const id = setInterval(fn, ms); __ivs.add(id); return id }
  const __clrIv = (id) => { clearInterval(id); __ivs.delete(id) }
  const __raf = (fn) => { const id = requestAnimationFrame((t) => { __rafs.delete(id); fn(t) }); __rafs.add(id); return id }
  const __caf = (id) => { cancelAnimationFrame(id); __rafs.delete(id) }
  const __audio = (src) => { const a = new Audio(src); __audios.push(a); return a }
  const __winAdd = (...a) => { window.addEventListener(...a); __wins.push(a) }
  const __docAdd = (...a) => { document.addEventListener(...a); __docs.push(a) }
  const __bodyAdd = (...a) => { document.body.addEventListener(...a); __docs.push(['__body', ...a]) }
  const __alert = (msg) => {
    const text = String(msg)
    if (typeof handlers.alert === 'function') handlers.alert(text)
    else window.alert(text)
  }

  /* Stub untuk handler yang tak terdefinisi di kode asli (agar tombol tidak error). */
  function closeSellAssetPopup() { const el = document.getElementById('sellAssetPopup'); if (el) el.style.display = 'none' }
  function useJailCard() {
    const el = document.getElementById('jailPopup'); if (el) el.style.display = 'none'
    try { if (typeof players !== 'undefined' && players[currentTurn]) players[currentTurn].inJail = false } catch (e) {}
  }


/* ======================= BOARD & TILE ORDER ======================= */
let tileOrder = [];

/* ================= GEN 12 2S ROULETTE MEMBERS ================= */
const rouletteMembers = [
    "NACHIA", "TRISHA", "NAYLA", "LANA", "NALA",
    "ERINE", "OLINE", "SHASA", "KIMMY", "MOREEN",
    "REGIE", "DELYNN", "RIBKA", "LILY", "LEVI",
    "FRITZY", "ARALIE"
];

// Bottom row → kiri dari GO
for (let c = 11; c >= 1; c--) tileOrder.push({ col: c, row: 11 });
// Left side → naik
for (let r = 10; r >= 1; r--) tileOrder.push({ col: 1, row: r });
// Top row → kanan
for (let c = 2; c <= 11; c++) tileOrder.push({ col: c, row: 1 });
// Right side → turun
for (let r = 2; r <= 10; r++) tileOrder.push({ col: 11, row: r });

/* ⬇️ TARUH DI SINI */
const tileNames = [
  "GO",                  // 0 (11,11)
  "Rumah Aralie",        // 1 (10,11)
  "Dana Umum",           // 2 (9,11)
  "Indonesia Arena",     // 3 (8,11)
  "Rumah Fritzy",        // 4 (7,11)
  "Pajak Jalan",         // 5 (6,11)
  "Rumah Ribka",         // 6 (5,11)
  "Teater JKT48",        // 7 (4,11)
  "Kesempatan",          // 8 (3,11)
  "Rumah Levi",          // 9 (2,11)
  "Penjara",             // 10 (1,11)

  "Rumah Lily",          // 11 (1,10)
  "Rumah Nachia",        // 12 (1,9)
  "Bank",                // 13 (1,8)
  "Kantor IDN",          // 14 (1,7)
  "Bali",                // 15 (1,6)
  "Rumah Regie",         // 16 (1,5)
  "Rumah Erine",         // 17 (1,4)
  "Kesempatan",          // 18 (1,3)
  "Rumah Kimmy",         // 19 (1,2)
  "Bebas Keliling",      // 20 (1,1)

  "Rumah Shasa",         // 21 (2,1)
  "Dana Umum",           // 22 (3,1)
  "FX Sudirman",         // 23 (4,1)
  "Lombok",              // 24 (5,1)
  "Rumah Lana",          // 25 (6,1)
  "Rumah Moreen",        // 26 (7,1)
  "Kesempatan",          // 27 (8,1)
  "Rumah Nayla",         // 28 (9,1)
  "Raja Ampat",          // 29 (10,1)
  "Ambil Alih",          // 30 (11,1)

  "Pantai Parangtritis", // 31 (11,2)
  "Hadiah Pajak",        // 32 (11,3)
  "Dana Umum",           // 33 (11,4)
  "Rumah Trisha",        // 34 (11,5)
  "Rumah Delynn",        // 35 (11,6)
  "Rumah Nala",          // 36 (11,7)
  "Kesempatan",          // 37 (11,8)
  "Ice BSD",             // 38 (11,9)
  "Rumah Oline"          // 39 (11,10)
];

const board = document.getElementById("board");


/* ======================= PLAYER COLORS ======================= */
const playerColors = ["#ff7675", "#74b9ff", "#55efc4", "#ffeaa7"];


/* ======================= MENU ======================= */
function resetMenu() {
    document.getElementById("multiplayerOptions").style.display = "none";
    document.getElementById("cpuOptions").style.display = "none";
    document.getElementById("btnCPU").style.display = "block";
    document.getElementById("btnMulti").style.display = "block";
}

function showCPU() {
    document.getElementById("btnCPU").style.display = "none";
    document.getElementById("btnMulti").style.display = "none";
    document.getElementById("cpuOptions").style.display = "flex";
}

function showMultiplayer() {
    document.getElementById("btnCPU").style.display = "none";
    document.getElementById("btnMulti").style.display = "none";
    document.getElementById("multiplayerOptions").style.display = "flex";
}

/* Nama pemain singkat & acak supaya tiap sesi terasa berbeda */
const shortPlayerNames = [
    "Ayu", "Bima", "Citra", "Dewi", "Eka", "Fajar", "Gita", "Hana",
    "Indra", "Joko", "Kiki", "Lala", "Mira", "Nanda", "Oka", "Putri",
    "Raka", "Sari", "Tio", "Vina"
];

function randomPlayerNames(count) {
    const pool = shortPlayerNames.slice();
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    const names = [];
    while (names.length < count) {
        const base = pool[names.length % pool.length];
        const round = Math.floor(names.length / pool.length);
        names.push(round ? base + " " + (round + 1) : base);
    }
    return names;
}

function startCPU(n) {
    // Pemain pertama manusia, sisanya komputer (nama tetap acak & singkat)
    const names = randomPlayerNames(n + 1);
    const cpuFlags = names.map((_, i) => i > 0);
    startGame(names, cpuFlags);
}

function startMultiplayer(n) {
    startGame(randomPlayerNames(n));
}


/* ======================= GAME START ======================= */
let players = [];
let currentTurn = 0;

function startGame(names, cpuFlags) {
    document.getElementById("menu").style.display = "none";
    document.getElementById("gameWrapper").style.display = "flex";
    board.style.display = "grid";

    setupPlayers(names, cpuFlags || []);
}


/* ======================= PLAYER SETUP ======================= */
function setupPlayers(names, cpuFlags) {
    players = [];
    const flags = cpuFlags || [];

    names.forEach((name, i) => {
        players.push({
            name,
            pos: 0,
            money: 1500,
            assets: 0,
            debt: 0,
            inJail: false,
            isCPU: flags[i] === true || /\bCPU\b/i.test(name),
            token: makeToken(i)
        });
    });

    // Reset HUD
    for (let i = 1; i <= 4; i++) {
        let hud = document.getElementById("hud" + i);
        hud.className = "playerHUD p" + i + " hud-base-" + i + " dim";
    }

    updateHUDVisibility(names.length);

    setTimeout(checkTurn, 300);
}


/* ======================= TOKEN ======================= */
function makeToken(i) {
    let t = document.createElement("div");
    t.className = "token";
    t.textContent = ["😀", "😎", "🤖", "👻"][i % 4];

    board.appendChild(t);
    moveTokenTo(0, t);

    return t;
}

// Cari elemen sel/corner papan berdasarkan grid-column & grid-row.
// Tidak memakai selector [style*=...] karena Vue menormalkan atribut style
// (spasi dihilangkan) sehingga string tidak pernah cocok.
function findTileEl(pos) {
    const cells = board.querySelectorAll(".cell, .corner");
    for (const el of cells) {
        if (el.style.gridColumn === String(pos.col) && el.style.gridRow === String(pos.row)) {
            return el;
        }
    }
    return null;
}

function moveTokenTo(tile, token) {
    const pos = tileOrder[tile];
    const target = findTileEl(pos);

    if (!target) return;

    const r = target.getBoundingClientRect();
    const b = board.getBoundingClientRect();

    // offset default (desktop)
    let offsetX = -19;
    let offsetY = -17;

    // 📱 offset khusus HP
    if (window.innerWidth < 768) {
        offsetX = -7; // geser kanan
        offsetY = -17;
    }

    token.style.left = (r.left - b.left + r.width / 2 + offsetX) + "px";
    token.style.top =  (r.top  - b.top  + r.height / 2 + offsetY) + "px";
}


/* ======================= DICE ======================= */
function rollDice(isCPU = false) {
    const rollBtn = document.getElementById("rollBtn");

    if (!isCPU) {
        rollBtn.disabled = true;
        rollBtn.style.opacity = 0.5;
    }

    const box = document.getElementById("diceBox");
    box.style.opacity = 1;

    box.classList.remove("shake", "pop");
    void box.offsetWidth;

    box.classList.add("shake");
    box.textContent = "🎲🎲";

    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    const total = d1 + d2;

    setTimeout(() => {
        box.classList.remove("shake");
        box.classList.add("pop");
        box.textContent = `${d1} + ${d2} = ${total}`;
        movePlayer(total);
    }, 600);

    setTimeout(() => box.style.opacity = 0, 1800);
}


/* ======================= MOVE PLAYER ======================= */
function movePlayer(steps) {
    let p = players[currentTurn];
    let moved = 0;

    let interval = __iv(() => {
        // Sebelum bergerak, cek apakah NEXT langkah akan melewati GO
        if ((p.pos + 1) % 40 === 0) {
            addPlayerMoney(p, 200);     // 🎁 Tambah uang (utang dilunasi dulu)
            updateAllHUD();             // Update tampilan
        }

        p.pos = (p.pos + 1) % 40;
        moveTokenTo(p.pos, p.token);

        moved++;
        if (moved >= steps) {
            __clrIv(interval);
            checkProperty(p.pos);
        }
    }, 250);
}

/* ======================= TURN SYSTEM ======================= */
function nextTurn() {
    do {
        currentTurn = (currentTurn + 1) % players.length;
    } while (players[currentTurn].eliminated);

    checkTurn();
}

function updateHUDVisibility(n) {
    for (let i = 1; i <= 4; i++) {
        document.getElementById("hud" + i).style.display = i <= n ? "block" : "none";
    }
}

/* ======================= CHECK TURN ======================= */
function checkTurn() {
    // pastikan currentTurn valid
    if (currentTurn == null || players.length === 0) return;

    let p = players[currentTurn];

    // 1) jika pemain sudah bangkrut → lewati ke pemain berikutnya
    if (p.eliminated) {
        nextTurn();
        return;
    }

    // 2) update HUD (pastikan data terlihat)
    updateAllHUD();
    highlightHUD();

    const rollBtn = document.getElementById("rollBtn");
    if (rollBtn) {
        // disable default, nanti di-enable jika giliran manusia
        rollBtn.disabled = true;
        rollBtn.style.opacity = 0.5;
    }

    // 3) kalau pemain di penjara
    if (p.inJail) {
        if (p.isCPU) {
            // CPU ambil keputusan tanpa popup
            cpuJailDecision();
            return;
        } else {
            // Player manusia → tampilkan popup penjara
            openJailPopup();
            return;
        }
    }

    // 4) Kalau CPU → otomatis lempar dadu (pakai isCPU flow yang sudah ada)
    if (p.isCPU) {
        if (rollBtn) { rollBtn.disabled = true; rollBtn.style.opacity = 0.5; }
        // beri delay kecil supaya UI stabil
        setTimeout(() => rollDice(true), 600);
        return;
    }

    // 5) Player manusia → enable tombol lempar dadu
    if (rollBtn) {
        rollBtn.disabled = false;
        rollBtn.style.opacity = 1;
    }
}

/* ======================= HUD HIGHLIGHT ======================= */
function highlightHUD() {
    players.forEach((p, i) => {
        let hud = document.getElementById("hud" + (i + 1));
        hud.className = `playerHUD p${i + 1} hud-base-${i + 1} dim` + (p.eliminated ? " is-bankrupt" : "");
    });

    let hud = document.getElementById("hud" + (currentTurn + 1));
    hud.classList.remove("dim");
    hud.classList.add(`player-active-${currentTurn + 1}`);
}


/* ======================= PROPERTY DATA ======================= */
const properties = {
    1:{name:"Rumah Aralie", price:120, rent:20},
    4:{name:"Rumah Fritzy", price:120, rent:20},
    6:{name:"Rumah Ribka", price:150, rent:25},
    9:{name:"Rumah Levi", price:150, rent:25},
    11:{name:"Rumah Lily", price:180, rent:30},
    12:{name:"Rumah Nachia", price:200, rent:35},
    16:{name:"Rumah Regie", price:220, rent:40},
    17:{name:"Rumah Erine", price:220, rent:40},
    19:{name:"Rumah Kimmy", price:240, rent:45},
    21:{name:"Rumah Shasa", price:260, rent:50},
    25:{name:"Rumah Lana", price:260, rent:50},
    26:{name:"Rumah Moreen", price:280, rent:55},
    28:{name:"Rumah Nayla", price:300, rent:60},
    34:{name:"Rumah Trisha", price:320, rent:65},
    35:{name:"Rumah Delynn", price:340, rent:70},
    36:{name:"Rumah Nala", price:360, rent:75},
    39:{name:"Rumah Oline", price:380, rent:80},

    15:{name:"Bali", price:200, rent:50},
    24:{name:"Lombok", price:240, rent:60},
    29:{name:"Raja Ampat", price:300, rent:80},
    31:{name:"Pantai Parangtritis", price:180, rent:45}
};

let ownership = {};
let pendingTile = null;


/* ======================= PROPERTY STAR ======================= */
function updatePropertyStar(tile, ownerIndex) {
    let prop = document.querySelector(`[data-tile="${tile}"]`);

    if (!prop) {
        const pos = tileOrder[tile];
        prop = findTileEl(pos);

        if (!prop) return;
        prop.setAttribute("data-tile", tile);
    }

    let old = prop.querySelector(".star");
    if (old) old.remove();

    const star = document.createElement("div");
    star.className = "star";
    star.textContent = "★";
    star.style.color = playerColors[ownerIndex];
    star.style.fontSize = "16px";
    star.style.fontWeight = "bold";

    prop.appendChild(star);
}


/* ======================= PROPERTY CHECK (FINAL FIX) ======================= */
function checkProperty(tile) {
    let p = players[currentTurn];

    /* ===== TILES KHUSUS ===== */

    if (tile === 7) return openTheaterPopup();
    if (tile === 38) return openIcePopup();
    if (tile === 14) return openIdnPopup();
    if (tile === 3) return openArenaPopup();
    if (tile === 23) return openFxPopup();
    if (tile === 13) return openBankPopup();
    if (tile === 5) return openTaxPopup();
    if (tile === 32) return openGiftTaxPopup();
    if (tile === 20) return openFreeMovePopup();
    if (tile === 2 || tile === 22 || tile === 33) return openDanaUmum();
    if (tile === 8 || tile === 18 || tile === 27 || tile === 37) return openKesempatan();
if (tile === 30) {
    let p = players[currentTurn];

    // CPU boleh ambil properti otomatis
    if (p.isCPU) {
        cpuStealProperty();
        return;
    }

    // Player manusia tetap buka popup
    openStealMenu();
    return;
}


    if (tile === 10) {
        sendToJail(currentTurn);
        return;
    }

    /* ===== BUKAN PROPERTY ===== */
    if (!properties[tile]) {
        nextTurn();
        return;
    }

    /* ===== BELUM ADA PEMILIK (FIX BUG 0 === false) ===== */
    if (ownership[tile] == null) {  // <---- FIX PALING KRUSIAL
        if (p.isCPU) cpuBuyDecision(tile);
        else openBuyPopup(tile);
        return;
    }

    /* ===== MILIK SENDIRI ===== */
    if (ownership[tile] === currentTurn) {
        nextTurn();
        return;
    }

    /* ===== BAYAR DENDA ===== */
    payRent(tile);
}

/* ======================= BUY POPUP ======================= */
function openBuyPopup(tile) {
    pendingTile = tile;
    const prop = properties[tile];

    document.getElementById("buyTitle").innerText = prop.name;
    document.getElementById("buyPrice").innerText = `Harga: $${prop.price} — Sewa: $${prop.rent}`;
    document.getElementById("buyPopup").style.display = "block";
}

function closeBuyPopup() {
    pendingTile = null;
    document.getElementById("buyPopup").style.display = "none";
    nextTurn();
}

function confirmBuy() {
    buyProperty(pendingTile);
    closeBuyPopup();
}

function buyProperty(tile) {
    let p = players[currentTurn];
    let price = properties[tile].price;

    spendPlayerMoney(p, price);
    p.assets += price;
    ownership[tile] = currentTurn;

    updatePropertyStar(tile, currentTurn);
    updateAllHUD();
}


/* ======================= CPU BUY ======================= */
function cpuBuyDecision(tile) {
    let p = players[currentTurn];
    let price = properties[tile].price;

    if (p.money >= price) buyProperty(tile);
    nextTurn();
}


/* ======================= RENT ======================= */
let pendingRent = null;
let pendingOwner = null;

function payRent(tile) {
    let owner = ownership[tile];
    let fine = Math.floor(properties[tile].price * 1.5);

    pendingRent = fine;
    pendingOwner = owner;
    pendingRentTile = tile;

    document.getElementById("rentPopupText").innerHTML =
        `Kamu masuk ke properti milik ${players[owner].name}<br>Denda: $${fine}`;
    document.getElementById("rentPopup").style.display = "block";
}

function payRentFine() {
    let renter = players[currentTurn];
    let ownerPlayer = players[pendingOwner];
    let fine = pendingRent;

    // Bayar denda: kalau uang tunai kurang, kekurangannya jadi utang
    spendPlayerMoney(renter, fine);
    addPlayerMoney(ownerPlayer, fine);
    updateAllHUD();

    document.getElementById("rentPopup").style.display = "none";

    // --- CPU otomatis ambil alih ---
    if (renter.isCPU) {
        cpuTakeoverAfterRent(pendingRentTile);
        pendingRent = null;
        pendingOwner = null;
        return;
    }

    // --- Player buka takeover ---
    openTakeoverPopup(pendingRentTile);

    pendingRent = null;
    pendingOwner = null;
}

/* ======================= HUD UPDATE ======================= */
function escapeHudText(text) {
    return String(text).replace(/[&<>"']/g, (c) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
}

function hudMoney(value) {
    const n = Number(value) || 0;
    return "$" + n.toLocaleString("id-ID");
}

function hudMarkup(p, i, bankrupt) {
    const color = playerColors[i] || "#94a3b8";
    const name = escapeHudText(p.name);
    const tag = p.isCPU ? '<span class="hud-tag">CPU</span>' : "";
    const head = `
        <div class="hud-name">
            <span class="hud-dot" style="--hud-color:${color}"></span>
            <span class="hud-name-text">${name}</span>
            ${bankrupt ? '<span class="hud-badge-bankrupt">BANKRUT</span>' : tag}
        </div>`;

    if (bankrupt) {
        return head + `
        <div class="hud-stats">
            <div class="hud-stat hud-stat--money"><span class="hud-ico">💰</span><span class="hud-label">Uang</span><span class="hud-val">$0</span></div>
            <div class="hud-stat hud-stat--asset"><span class="hud-ico">🏠</span><span class="hud-label">Aset</span><span class="hud-val">$0</span></div>
            <div class="hud-stat hud-stat--debt is-zero"><span class="hud-ico">💸</span><span class="hud-label">Utang</span><span class="hud-val">$0</span></div>
        </div>`;
    }

    return head + `
        <div class="hud-stats">
            <div class="hud-stat hud-stat--money"><span class="hud-ico">💰</span><span class="hud-label">Uang</span><span class="hud-val">${hudMoney(p.money)}</span></div>
            <div class="hud-stat hud-stat--asset"><span class="hud-ico">🏠</span><span class="hud-label">Aset</span><span class="hud-val">${hudMoney(p.assets)}</span></div>
            <div class="hud-stat hud-stat--debt${p.debt > 0 ? "" : " is-zero"}"><span class="hud-ico">💸</span><span class="hud-label">Utang</span><span class="hud-val">${hudMoney(p.debt)}</span></div>
        </div>`;
}

function updateAllHUD() {
    players.forEach((p, i) => {
        let hud = document.getElementById("hud" + (i + 1));
        if (!hud) return;

        hud.classList.toggle("is-bankrupt", !!p.eliminated);
        hud.style.opacity = p.eliminated ? 0.55 : 1;
        hud.style.filter = p.eliminated ? "grayscale(100%)" : "none";
        hud.innerHTML = hudMarkup(p, i, !!p.eliminated);
    });
}

/* ======================= SISTEM UANG & UTANG ======================= */
// Uang tidak pernah minus. Kalau pengeluaran melebihi uang tunai,
// kekurangannya otomatis dicatat sebagai utang.
function spendPlayerMoney(p, amount) {
    const total = Math.max(0, Number(amount) || 0);
    if (total === 0) return 0;

    if (p.money >= total) {
        p.money -= total;
        return 0;
    }

    const shortfall = total - Math.max(0, p.money);
    p.money = 0;
    p.debt += shortfall;
    return shortfall;
}

// Semua pemasukan baru: lunasi utang dulu, sisanya baru masuk uang.
function addPlayerMoney(p, amount) {
    let sisa = Math.max(0, Number(amount) || 0);

    if (sisa > 0 && p.debt > 0) {
        const bayar = Math.min(p.debt, sisa);
        p.debt -= bayar;
        sisa -= bayar;
    }

    p.money += sisa;
    return sisa;
}

/* ========== CPU RANDOM HELPER ========== */
function cpuPickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

/* ======================= THEATER POPUP ======================= */
function openTheaterPopup() {
    let p = players[currentTurn];

    // CPU pilih otomatis
    if (p.isCPU) {
        let pick = cpuPickRandom(["show", "roulette", "gift"]);
        theaterAction(pick);
        return; // jangan buka popup
    }

    document.getElementById("theaterPopup").style.display = "block";
}

function closeTheaterPopup() {
    document.getElementById("theaterPopup").style.display = "none";
    nextTurn();
}

function theaterAction(type) {
    let p = players[currentTurn];

if (type === "show") {
    spendPlayerMoney(p, 200);
    updateAllHUD();

    // buka popup pilih show
    closeTheaterPopup();
    openShowSelectPopup();
    return;
}
if (type === "roulette") {
    spendPlayerMoney(p, 100);
    updateAllHUD();
    closeTheaterPopup();
    openRoulettePopup();
    return;
}
    if (type === "gift") spendPlayerMoney(p, 50);

    updateAllHUD();
    closeTheaterPopup();
}

/* ======================= ICE BSD POPUP ======================= */
function openIcePopup() {
    let p = players[currentTurn];

    // CPU pilih otomatis
    if (p.isCPU) {
        let pick = cpuPickRandom(["pp","shirt","lanyard","card","mng","2s"]);
        iceAction(pick);
        return;
    }

    document.getElementById("icePopup").style.display = "block";
}

function closeIcePopup() {
    document.getElementById("icePopup").style.display = "none";
    nextTurn();
}

function iceAction(type) {
    let p = players[currentTurn];

    const cost = {
        pp: 80,
        shirt: 150,
        lanyard: 45,
        card: 50,
        mng: 50,
        "2s": 180
    };

    // potong uang
    spendPlayerMoney(p, cost[type]);
    updateAllHUD();

    // tutup popup utama ICE
    closeIcePopup();

    // jika tipe 2S, buka popup pilih member
    if (type === "2s") {
        openPopupPilihMember();
        return;
    }

    // tipe lain selesai di sini
}

/* ======================= IDN POPUP ======================= */
function openIdnPopup() {
    let p = players[currentTurn];

    // CPU pilih otomatis
    if (p.isCPU) {
        let pick = cpuPickRandom(["main", "makan", "masak"]);
        idnAction(pick);
        return; // CPU tidak buka popup
    }

    document.getElementById("idnPopup").style.display = "block";
}

function closeIdnPopup() {
    document.getElementById("idnPopup").style.display = "none";
    
    // Aktifkan kembali tombol lempar dadu
    const rollBtn = document.getElementById("rollBtn");
    if (rollBtn) rollBtn.disabled = false;

    nextTurn();
}

function idnAction(type) {
    let p = players[currentTurn];

    if (type === "main") {
        spendPlayerMoney(p, 80);
        updateAllHUD();

        closeIdnPopup();
        openIdnMainSelect();   // popup pilih video “main”
        return;
    }

    if (type === "makan") {
        spendPlayerMoney(p, 80);
        updateAllHUD();

        closeIdnPopup();
        openIdnMakanSelect();  // popup pilih video “makan”
        return;
    }

    if (type === "masak") {
        spendPlayerMoney(p, 80);
        updateAllHUD();

        closeIdnPopup();
        openIdnMasakSelect();  // popup pilih video “masak”
        return;
    }

    updateAllHUD();
    closeIdnPopup();
}

/* ======================= ARENA POPUP ======================= */
function openArenaPopup() {
    let p = players[currentTurn];

    // CPU otomatis
    if (p.isCPU) {
        let pick = cpuPickRandom(["vip","festival","seating"]);
        arenaAction(pick);
        return;
    }

    document.getElementById("arenaPopup").style.display = "block";
}

function closeArenaPopup() {
    document.getElementById("arenaPopup").style.display = "none";
    nextTurn();
}

function arenaAction(type) {
    let p = players[currentTurn];

    if (type === "vip") spendPlayerMoney(p, 480);
    if (type === "festival") spendPlayerMoney(p, 55);
    if (type === "seating") spendPlayerMoney(p, 65);

    updateAllHUD();
    closeArenaPopup();
}

/* ======================= JAIL SYSTEM FINAL ======================= */

const jailIndex = 10; // posisi penjara (tile 10)
let jailWait = {};    // berisi sisa ronde tiap pemain

// FUNGSI MASUK PENJARA
function sendToJail(playerIndex) {
    const p = players[playerIndex];
    p.pos = jailIndex;
    p.inJail = true;
    jailWait[playerIndex] = 3;

    moveTokenTo(jailIndex, p.token);

    // CPU tidak boleh buka popup
    if (p.isCPU) {
        cpuJailDecision();
        return;
    }

    // Player manusia → buka popup
    openJailPopup();
}

/* ---- POPUP ---- */
function openJailPopup() {
    const p = players[currentTurn];
    document.getElementById("jailDesc").innerHTML =
        `Sisa menunggu: <b>${jailWait[currentTurn]}</b> ronde`;

    document.getElementById("jailPopup").style.display = "block";
}

function closeJailPopup() {
    document.getElementById("jailPopup").style.display = "none";
}

/* ---- 1. BAYAR 100 ---- */
function jailPay() {
    const p = players[currentTurn];

    // Kalau uang tunai kurang, kekurangannya otomatis jadi utang
    spendPlayerMoney(p, 100);
    p.inJail = false;
    jailWait[currentTurn] = 0;

    updateAllHUD();
    closeJailPopup();
    checkTurn(); // kembali ke turn normal
}

/* ---- 2. TUNGGU 3 RONDE ---- */
function jailWaitTurn() {
    jailWait[currentTurn]--;

    if (jailWait[currentTurn] <= 0) {
        players[currentTurn].inJail = false;
        jailWait[currentTurn] = 0;
        __alert("Kamu bebas setelah menunggu 3 ronde!");
        closeJailPopup();
        checkTurn();
    } else {
        closeJailPopup();
        nextTurn();
    }
}

/* ---- 3. ROLL UNTUK DOUBLE ---- */
function jailRollDouble() {
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;

    __alert(`Dadu: ${d1} & ${d2}`);

    if (d1 === d2) {
        players[currentTurn].inJail = false;
        jailWait[currentTurn] = 0;
        __alert("KAMU DAPAT DOUBLE! BEBAS!");
        closeJailPopup();
        checkTurn();
    } else {
        jailWait[currentTurn]--;
        if (jailWait[currentTurn] <= 0) {
            players[currentTurn].inJail = false;
            __alert("Kamu bebas karena sudah 3 ronde!");
            closeJailPopup();
            checkTurn();
        } else {
            __alert("Tidak kembar, tetap di penjara.");
            closeJailPopup();
            nextTurn();
        }
    }
}

function openJailPopup() {
    const p = players[currentTurn];

    if (jailWait[currentTurn] == null) {
        jailWait[currentTurn] = 3;
    }

    document.getElementById("jailDesc").innerHTML =
        `Sisa menunggu: <b>${jailWait[currentTurn]}</b> ronde`;
    
    // Tampilkan tombol Kartu Bebas Penjara jika pemain punya
    document.getElementById("useJailCardBtn").style.display =
        p.getOutOfJailCard ? "inline-block" : "none";

    document.getElementById("jailPopup").style.display = "block";
}

/* ======================= FX SUDIRMAN POPUP ======================= */
function openFxPopup() {
    let p = players[currentTurn];

    // CPU otomatis pilih tanpa popup
    if (p.isCPU) {
        let pick = cpuPickRandom(["climb","pokemon","yoga","belanja","makan","wajah","gym"]);
        fxAction(pick);
        return;
    }

    // Player manusia → tampilkan popup
    document.getElementById("fxPopup").style.display = "block";
}

function closeFxPopup() {
    document.getElementById("fxPopup").style.display = "none";
    nextTurn();
}

function fxAction(type) {
    let p = players[currentTurn];

    const cost = {
        climb: 100,
        pokemon: 100,
        yoga: 150,
        belanja: 200,
        makan: 100,
        wajah: 200,
        gym: 150
    };

    spendPlayerMoney(p, cost[type]);

    updateAllHUD();
    closeFxPopup();
}

/* ======================= BANK SYSTEM (FINAL) ======================= */

function openBankPopup() {
    let p = players[currentTurn];

    // ===== CPU MODE =====
    if (p.isCPU) {
        cpuBankAction();
        return;
    }

    // ===== PLAYER =====
    document.getElementById("bankPopup").style.display = "block";
    backToBankStep1();
}

function closeBankPopup() {
    document.getElementById("bankPopup").style.display = "none";
    nextTurn();
}

/* STEP SWITCHING */
function showLoanOptions() {
    document.getElementById("bankStep1").style.display = "none";
    document.getElementById("bankLoanOptions").style.display = "block";
    document.getElementById("bankDebtOptions").style.display = "none";
}

function showDebtOptions() {
    let p = players[currentTurn];

    document.getElementById("bankStep1").style.display = "none";
    document.getElementById("bankLoanOptions").style.display = "none";
    document.getElementById("bankDebtOptions").style.display = "block";

    document.getElementById("pay250").disabled = p.debt < 250;
    document.getElementById("pay500").disabled = p.debt < 500;
    document.getElementById("pay750").disabled = p.debt < 750;
    document.getElementById("pay1000").disabled = p.debt < 1000;
}

function backToBankStep1() {
    document.getElementById("bankStep1").style.display = "block";
    document.getElementById("bankLoanOptions").style.display = "none";
    document.getElementById("bankDebtOptions").style.display = "none";
}

/* PLAYER: PINJAM UANG */
function bankLoan(amount) {
    let p = players[currentTurn];
    p.money += amount;
    p.debt += amount;

    updateAllHUD();
    closeBankPopup();
}

/* PLAYER: BAYAR UTANG */
function payDebt(amount) {
    let p = players[currentTurn];

    if (p.money < amount) {
        __alert("Uangmu tidak cukup!");
        return;
    }

    p.money -= amount;
    p.debt -= amount;
    if (p.debt < 0) p.debt = 0;

    updateAllHUD();
    closeBankPopup();
}

/* ============ CPU AUTO DECISION ============ */
function cpuBankAction() {
    let p = players[currentTurn];

    // Jika punya utang → bayar dulu
    if (p.debt >= 250) {
        let bayar = Math.min(p.debt, 250);
        if (p.money >= bayar) {
            p.money -= bayar;
            p.debt -= bayar;
        }
    }
    // Kalau uang sedikit → pinjam 250
    else if (p.money < 150) {
        p.money += 250;
        p.debt += 250;
    }

    updateAllHUD();

    // lanjut turn
    setTimeout(() => nextTurn(), 500);
}

/* ======================= PAJAK JALAN ======================= */
function openTaxPopup() {
    document.getElementById("taxPopup").style.display = "block";
}

function payTax() {
    let p = players[currentTurn];
    spendPlayerMoney(p, 200);

    updateAllHUD();
    document.getElementById("taxPopup").style.display = "none";
    nextTurn();
}

/* ======================= HADIAH PAJAK ======================= */
function openGiftTaxPopup() {
    document.getElementById("giftTaxPopup").style.display = "block";
}

function claimTaxGift() {
    let p = players[currentTurn];
    addPlayerMoney(p, 100);
    updateAllHUD();

    document.getElementById("giftTaxPopup").style.display = "none";
    nextTurn();
}

/* ======================= BEBAS KELILING ======================= */
function openFreeMovePopup() {
    let p = players[currentTurn];

    // CPU = auto pilih tile (paling simple: pilih tile acak)
    if (p.isCPU) {
        let randomTile = Math.floor(Math.random() * 40);
        freeMoveTo(randomTile);
        return;
    }

    // PLAYER manusia → tampilkan popup
    const container = document.getElementById("freeMoveOptions");
    container.innerHTML = ""; 

    tileOrder.forEach((pos, i) => {
        let btn = document.createElement("button");
        btn.textContent = tileNames[i] || `Tile ${i}`;
        btn.style.margin = "4px";
        btn.style.padding = "6px 10px";
        btn.onclick = () => freeMoveTo(i);
        container.appendChild(btn);
    });

    document.getElementById("freeMovePopup").style.display = "block";
}

function freeMoveTo(tileIndex) {
    let p = players[currentTurn];
    p.pos = tileIndex;  
    moveTokenTo(tileIndex, p.token);

    document.getElementById("freeMovePopup").style.display = "none";

    // CEGAH double trigger: delay sedikit
    setTimeout(() => {
        checkProperty(tileIndex);
    }, 50);
}

function closeFreeMovePopup() {
    document.getElementById("freeMovePopup").style.display = "none";
    nextTurn(); // Kalau batal, tetap lanjut turn
}

/* ======================= DANA UMUM ======================= */
const danaUmumCards = [
    { text: "Member kasih hadiah Photocard spesial 🎁\nKamu dapat $150", 
      effect: (p) => { addPlayerMoney(p, 150); updateAllHUD(); } 
    },

    { text: "Kamu menang kuis di Theater JKT48 👗\nKamu dapat $200", 
      effect: (p) => { addPlayerMoney(p, 200); updateAllHUD(); } 
    },

    { text: "Ongkos transport ke acara Handshake 🚕\nBayar $100", 
      effect: (p) => { spendPlayerMoney(p, 100); updateAllHUD(); } 
    },

    { text: "Bayar biaya membership OFC JKT48 💳\nBayar $200", 
      effect: (p) => { spendPlayerMoney(p, 200); updateAllHUD(); } 
    },

    { text: "Trip wisata ke Bali ✈\nPindah ke Bali dan dapat $100", 
      effect: (p) => { 
          p.pos = 15; 
          addPlayerMoney(p, 100); 
          moveTokenTo(15, p.token); 
          p.justTeleported = true; 
          updateAllHUD(); 
      } 
    },

    { text: "Tiket liburan ke Raja Ampat 🛫\nPindah ke Raja Ampat", 
      effect: (p) => { 
          p.pos = 29; 
          moveTokenTo(29, p.token); 
          p.justTeleported = true; 
          updateAllHUD(); 
      } 
    },

    { text: "Kartu Bebas Penjara 🚔\nSimpan kartu ini", 
      effect: (p) => { 
          p.getOutOfJailCard = true; 
          updateAllHUD(); 
      } 
    },

    { text: "Bank salah transfer ke kamu 🏦\nKamu dapat $250", 
      effect: (p) => { addPlayerMoney(p, 250); updateAllHUD(); } 
    },

    { text: "Bayar pajak jalan untuk renovasi kota 💸\nBayar $150", 
      effect: (p) => { spendPlayerMoney(p, 150); updateAllHUD(); } 
    },

    { text: "Kamu jadi Fanbase Tergokil 2025 🌟\nKamu dapat $300", 
      effect: (p) => { addPlayerMoney(p, 300); updateAllHUD(); } 
    },
];

function openDanaUmum() {
    let p = players[currentTurn];
    let card = danaUmumCards[Math.floor(Math.random() * danaUmumCards.length)];

    document.getElementById("danaUmumText").textContent = card.text;
    document.getElementById("danaUmumPopup").style.display = "block";

    // RESET dulu biar aman
    p.justTeleported = false;

    // jalankan efek
    card.effect(p);
    updateAllHUD();

    return; 
}

function closeDanaUmumPopup() {
    document.getElementById("danaUmumPopup").style.display = "none";

    let p = players[currentTurn];

    // Jika efek kartu MEMINDAHKAN POSISI (teleport)
    if (p.justTeleported) {
        p.justTeleported = false; // reset
        // Panggil tile di posisi baru
        checkProperty(p.pos);
        return; 
    }

    // Jika tidak teleport → lanjut turn seperti biasa
    nextTurn();
}

/* ======================= KESEMPATAN ======================= */
const kesempatanCards = [
    {
        text: "Pergi ke GO! 🎉\nAmbil $200 saat lewat",
        effect: (p) => {
            if (p.pos > 0) addPlayerMoney(p, 200);
            p.pos = 0;
            moveTokenTo(0, p.token);
            p.justTeleported = true;
        }
    },

    {
        text: "Advance ke FX Sudirman 🏙️\nJika lewat GO, dapat $200",
        effect: (p) => {
            if (p.pos > 23) addPlayerMoney(p, 200);
            p.pos = 23;
            moveTokenTo(23, p.token);
            p.justTeleported = true;
        }
    },

    {
        text: "Pergi ke Bank 💵\nSaat tiba tidak ada biaya",
        effect: (p) => {
            if (p.pos > 13) addPlayerMoney(p, 200);
            p.pos = 13;
            moveTokenTo(13, p.token);
            p.justTeleported = true;
        }
    },

{
    text: "Pergi ke Penjara 🚔\nKamu tidak menerima $200",
    effect: (p) => {
        p.pos = 10;
        p.inJail = true;
        jailWait[currentTurn] = 3;
        moveTokenTo(10, p.token);
        p.justTeleported = true; // ← WAJIB!!!
    }
},

    {
        text: "Kamu menjadi bintang tamu di Indonesia Arena ⭐\nDapat $240",
        effect: (p) => { addPlayerMoney(p, 240); }
    },

    {
        text: "Biaya perbaikan DSLR untuk foto member 📷\nBayar $150",
        effect: (p) => { spendPlayerMoney(p, 150); }
    },

    {
        text: "Dapat undangan event spesial di Teater JKT48 🎤\nDapat $100",
        effect: (p) => { addPlayerMoney(p, 100); }
    },

    {
        text: "Kamu menang mini game di acara OFC 🎮\nDapat $180",
        effect: (p) => { addPlayerMoney(p, 180); }
    },

    {
        text: "Kalah battle game di FX Sudirman 😭\nBayar $80",
        effect: (p) => { spendPlayerMoney(p, 80); }
    },

    {
        text: "Advance ke ICE BSD ❄️\nJika lewat GO, dapat $200",
        effect: (p) => {
            if (p.pos > 38) addPlayerMoney(p, 200);
            p.pos = 38;
            moveTokenTo(38, p.token);
            p.justTeleported = true;
        }
    }
];

function openKesempatan() {
    let p = players[currentTurn];
    let card = kesempatanCards[Math.floor(Math.random() * kesempatanCards.length)];

    document.getElementById("kesempatanText").textContent = card.text;
    document.getElementById("kesempatanPopup").style.display = "block";

    // RESET FLAG
    p.justTeleported = false;

    card.effect(p);
    updateAllHUD();

    return;
}

function closeKesempatanPopup() {
    // tutup popup
    document.getElementById("kesempatanPopup").style.display = "none";

    let p = players[currentTurn];

    // Jika kartu menyebabkan teleport → panggil checkProperty() sekarang.
    // checkProperty() akan membuka popup lokasi yang sesuai (mis. Ice BSD),
    // dan urutan nextTurn akan ditangani oleh popup lokasi itu (mis. closeIcePopup).
    if (p.justTeleported) {
        p.justTeleported = false;   // reset flag agar tidak ter-trigger lagi
        // panggil checkProperty di posisi baru (tidak lakukan nextTurn di sini)
        checkProperty(p.pos);
        return;
    }

    // Kalau tidak teleport → lanjut normal
    nextTurn();
}

let pendingRentTile = null; // agar tahu tile mana

// MODIFIKASI KECIL DI payRent supaya menyimpan tile
// (HANYA TAMBAHKAN baris terakhir ini)
function payRent(tile) {
    let owner = ownership[tile];
    let fine = Math.floor(properties[tile].price * 1.5);

    pendingRent = fine;
    pendingOwner = owner;
    pendingRentTile = tile;  // <--- TAMBAHKAN INI

    document.getElementById("rentPopupText").innerHTML =
        `Kamu masuk ke properti milik P${owner+1}<br>Denda: $${fine}`;

    document.getElementById("rentPopup").style.display = "block";
}

function openTakeoverPopup(tile) {
    let prop = properties[tile];
    document.getElementById("takeoverText").innerHTML =
        `Ambil alih <b>${prop.name}</b> seharga <b>$${prop.price}</b>?`;

    document.getElementById("takeoverPopup").style.display = "block";
}

function confirmTakeover() {
    const tile = pendingRentTile;
    const p = players[currentTurn];
    const price = properties[tile].price;

    spendPlayerMoney(p, price);
    players[ownership[tile]].assets -= price;
    p.assets += price;

    ownership[tile] = currentTurn;
    updatePropertyStar(tile, currentTurn);
    updateAllHUD();

    pendingRentTile = null;
    document.getElementById("takeoverPopup").style.display = "none";
    nextTurn();
}

function skipTakeover() {
    pendingRentTile = null;
    document.getElementById("takeoverPopup").style.display = "none";
    nextTurn();
}

function openStealMenu() {
    const container = document.getElementById("stealOptions");
    container.innerHTML = "";

    let p = players[currentTurn];

    // Kumpulkan semua property milik pemain lain
    let enemyTiles = Object.keys(ownership)
        .filter(t => ownership[t] != null && ownership[t] !== currentTurn)
        .map(t => parseInt(t));

    // Kalau tidak ada yang bisa diambil
    if (enemyTiles.length === 0) {
        container.innerHTML = "<p>Tidak ada properti pemain lain.</p>";
        document.getElementById("stealPopup").style.display = "block";
        return;
    }

    // Buat tombol tiap properti
    enemyTiles.forEach(tile => {
        let btn = document.createElement("button");
        btn.textContent = properties[tile].name;
        btn.style.display = "block";
        btn.style.margin = "5px auto";
        btn.onclick = () => stealProperty(tile);
        container.appendChild(btn);
    });

    document.getElementById("stealPopup").style.display = "block";
}

function stealProperty(tile) {
    let oldOwner = ownership[tile];
    let newOwner = currentTurn;

    let price = properties[tile].price;

    // Kurangi aset owner lama
    players[oldOwner].assets -= price;

    // Tambah aset pemilik baru
    players[newOwner].assets += price;

    // Ubah kepemilikan
    ownership[tile] = newOwner;

    // Update bintang warna
    updatePropertyStar(tile, newOwner);

    updateAllHUD();

    document.getElementById("stealPopup").style.display = "none";
    nextTurn();
}

function closeStealPopup() {
    document.getElementById("stealPopup").style.display = "none";
    nextTurn();
}

function cpuStealProperty() {
    let cpu = players[currentTurn];

    // cari semua properti milik pemain lain
    let enemyTiles = Object.keys(ownership)
        .filter(t => ownership[t] != null && ownership[t] !== currentTurn)
        .map(t => parseInt(t));

    // jika tidak ada properti lawan
    if (enemyTiles.length === 0) {
        nextTurn();
        return;
    }

    // pilih properti termurah (biar simple)
    let chosen = enemyTiles.sort((a, b) => properties[a].price - properties[b].price)[0];

    let oldOwner = ownership[chosen];

    // pindahkan aset
    players[oldOwner].assets -= properties[chosen].price;
    cpu.assets += properties[chosen].price;

    // ubah kepemilikan
    ownership[chosen] = currentTurn;

    // update bintang
    updatePropertyStar(chosen, currentTurn);
    updateAllHUD();

    // lanjut turn
    nextTurn();
}

function cpuTakeoverAfterRent(tile) {
    let cpu = players[currentTurn];
    let oldOwner = ownership[tile];

    // harga properti
    let price = properties[tile].price;

    // CPU cuma takeover kalau uangnya cukup
    if (cpu.money >= price) {

        spendPlayerMoney(cpu, price);
        cpu.assets += price;
        players[oldOwner].assets -= price;

        // pindahkan kepemilikan
        ownership[tile] = currentTurn;

        // update tampilan
        updatePropertyStar(tile, currentTurn);
        updateAllHUD();
    }

    nextTurn();
}

function cpuJailDecision() {
    let p = players[currentTurn];

    // 1. Kalau CPU punya kartu bebas penjara → pakai
    if (p.getOutOfJailCard) {
        p.getOutOfJailCard = false;
        p.inJail = false;
        jailWait[currentTurn] = 0;
        updateAllHUD();
        nextTurn();
        return;
    }

    // 2. Kalau uang cukup → bayar $100
    if (p.money >= 100) {
        spendPlayerMoney(p, 100);
        p.inJail = false;
        jailWait[currentTurn] = 0;
        updateAllHUD();
        nextTurn();
        return;
    }

    // 3. Kalau tidak punya uang → tunggu 1 ronde
    jailWait[currentTurn]--;

    if (jailWait[currentTurn] <= 0) {
        p.inJail = false;
        jailWait[currentTurn] = 0;
    }

    updateAllHUD();
    nextTurn();
}

/* ======================= MONEY SYSTEM & SELL ASSET ======================= */

let pendingPaymentAmount = 0;
let pendingPaymentCallback = null;

/* Pembayaran: uang tunai dulu, sisanya jadi utang */
function openSellAssetPopup(playerIndex, requiredAmount, callback) {
    let p = players[playerIndex];

    spendPlayerMoney(p, requiredAmount);
    updateAllHUD();

    if (typeof callback === "function") callback();
}

/* Proses menjual aset */
function sellAsset(playerIndex, tile, button, sellValue) {
    let p = players[playerIndex];

    addPlayerMoney(p, sellValue);
    p.assets -= properties[tile].price;
    ownership[tile] = null;

    updatePropertyStar(tile, null);
    updateAllHUD();

    button.disabled = true;
    button.style.opacity = "0.4";
    button.textContent += " (Terjual)";

    // Kalau uang sudah cukup → jalankan pembayaran
    if (p.money >= pendingPaymentAmount) {
        document.getElementById("sellAssetPopup").style.display = "none";
        pendingPaymentCallback();
        pendingPaymentCallback = null;
        return;
    }

    // Kalau properti habis → uang tetap bisa minus, tidak bangkrut otomatis
    let stillOwned = Object.keys(ownership).filter(t => ownership[t] == playerIndex);
    if (stillOwned.length === 0) {
        // izinkan pembayaran dengan uang yang ada (bisa minus)
        document.getElementById("sellAssetPopup").style.display = "none";
        spendPlayerMoney(p, pendingPaymentAmount);
        updateAllHUD();
        pendingPaymentCallback();
        return;
    }
}

function eliminatePlayer(playerIndex) {
    __alert(players[playerIndex].name + " bangkrut dan keluar dari permainan!");

    players[playerIndex].eliminated = true;

    // hapus semua kepemilikan
    Object.keys(ownership).forEach(tile => {
        if (ownership[tile] == playerIndex) ownership[tile] = null;
    });

    updateAllHUD();

    // cek pemenang
    let alive = players.filter(p => !p.eliminated);
    if (alive.length === 1) {
        __alert("GAME OVER! Pemenang: " + alive[0].name);
        location.reload();
        return;
    }

    // Jika pemain yang sedang turn saat ini baru saja di-eliminate,
    // kita lanjutkan ke nextTurn supaya giliran tidak stuck di pemain mati.
    if (playerIndex === currentTurn) {
        nextTurn();
    }
}

function cpuAutoSell(playerIndex, amountNeeded, onComplete) {
    let p = players[playerIndex];

    // Cek apakah uangnya sudah cukup
    if (p.money >= amountNeeded) {
        if (onComplete) onComplete();
        return;
    }

    // Cari semua aset milik CPU
    let ownedTiles = Object.keys(ownership)
        .filter(t => ownership[t] == playerIndex)
        .map(t => parseInt(t));

    // Jika CPU tidak punya aset → bangkrut
    if (ownedTiles.length === 0) {
        eliminatePlayer(playerIndex);
        return;
    }

    // Pilih aset termurah untuk dijual
    ownedTiles.sort((a, b) => properties[a].price - properties[b].price);
    let tile = ownedTiles[0];

    // CPU menjual aset termurah
    addPlayerMoney(p, properties[tile].price);
    p.assets -= properties[tile].price;
    ownership[tile] = null;

    updatePropertyStar(tile, null);
    updateAllHUD();

    // Lanjutkan lagi sampai cukup
    cpuAutoSell(playerIndex, amountNeeded, onComplete);
}

function chargeMoney(playerIndex, amount, onComplete) {
    let p = players[playerIndex];

    spendPlayerMoney(p, amount);
    updateAllHUD();
    if (onComplete) onComplete();
}

/* ======================= SHOW SELECT ======================= */
function openShowSelectPopup() {
    document.getElementById("showSelectPopup").style.display = "block";
}

function closeShowSelectPopup() {
    document.getElementById("showSelectPopup").style.display = "none";
    nextTurn(); // selesai pilih, lanjut game
}

/* ======================= PLAY SHOW VIDEO ======================= */
function playShow(show) {
    let url = "";

    if (show === "pajama") {
        url = "https://www.youtube.com/embed/43In6pCqiOI";
    } 

    if (show === "aitakatta") {
        url = "https://www.youtube.com/embed/cn2JNT31rIQ?start=5315";
    }

    document.getElementById("videoFrame").src = url;
    document.getElementById("showSelectPopup").style.display = "none";
    document.getElementById("videoPopup").style.display = "block";
}

function closeVideoPopup() {
    document.getElementById("videoFrame").src = "";
    document.getElementById("videoPopup").style.display = "none";
    nextTurn();
}

/* ======================= OPEN/CLOSE ROULETTE ======================= */
function openRoulettePopup() {
    document.getElementById("roulettePopup").style.display = "block";
}

function closeRoulettePopup() {
    document.getElementById("roulettePopup").style.display = "none";
    nextTurn();
}


/* ======================= SPIN ROULETTE ======================= */
function spinRoulette() {
    // Ambil member acak
    let picked = rouletteMembers[Math.floor(Math.random() * rouletteMembers.length)];

    // Simpan nama
    document.getElementById("rouletteResultName").innerText = "Kamu dapat: " + picked;

    // Ganti foto member (nama file format: images/ + lowercase + "2sr.jpg")
    let fileName = "/images/" + picked.toLowerCase() + "2sr.jpg";
    document.getElementById("memberPhoto").src = fileName;

    // tutup popup awal
    document.getElementById("roulettePopup").style.display = "none";

    // Reset tampilan capture sebelum memulai sesi baru
    resetRouletteCapture();

    // Buka popup kamera + foto member
    document.getElementById("rouletteResultPopup").style.display = "block";

    startCamera(); // Nyalakan kamera
}


/* ======================= START CAMERA ======================= */
function startCamera() {
    let video = document.getElementById("cameraPreview");

    navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then(stream => {
            video.srcObject = stream;
        })
        .catch(err => {
            __alert("Tidak bisa mengakses kamera!");
        });
}

/* ======================= CAPTURE FOTO 2S ======================= */
let rouletteCaptureUrl = null;

function loadRouletteImage(src) {
    return new Promise((resolve) => {
        if (!src) return resolve(null);
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
    });
}

function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
}

function drawCoverImage(ctx, img, x, y, w, h) {
    if (!img) return;
    const iw = img.videoWidth || img.naturalWidth || img.width || 0;
    const ih = img.videoHeight || img.naturalHeight || img.height || 0;
    if (!iw || !ih) return;
    const scale = Math.max(w / iw, h / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

function drawRoulettePanel(ctx, img, x, y, w, h) {
    const pad = 10;

    ctx.save();
    ctx.shadowColor = "rgba(214, 51, 108, 0.2)";
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = "#ffffff";
    roundRectPath(ctx, x, y, w, h, 26);
    ctx.fill();
    ctx.restore();

    const ix = x + pad;
    const iy = y + pad;
    const iw = w - pad * 2;
    const ih = h - pad * 2;

    ctx.save();
    roundRectPath(ctx, ix, iy, iw, ih, 18);
    ctx.clip();
    ctx.fillStyle = "#fde7ef";
    ctx.fillRect(ix, iy, iw, ih);
    drawCoverImage(ctx, img, ix, iy, iw, ih);
    ctx.restore();
}

function resetRouletteCapture() {
    rouletteCaptureUrl = null;

    const stage = document.getElementById("rouletteCaptureStage");
    const preview = document.getElementById("rouletteCapturePreview");
    const retake = document.getElementById("rouletteRetakeBtn");
    const download = document.getElementById("rouletteDownloadBtn");
    const video = document.getElementById("cameraPreview");

    if (stage) stage.style.display = "flex";
    if (preview) {
        preview.style.display = "none";
        preview.removeAttribute("src");
    }
    if (retake) retake.style.display = "none";
    if (download) {
        download.disabled = true;
        download.style.display = "none";
    }
    if (video) video.style.display = "block";
}

async function captureRoulettePhoto() {
    const video = document.getElementById("cameraPreview");
    if (!video || !video.videoWidth || !video.videoHeight) {
        __alert("Kamera belum siap. Tunggu sebentar lalu coba lagi ya.");
        return;
    }

    const member = document.getElementById("memberPhoto");
    const memberImg = await loadRouletteImage(member ? member.src : "");
    const resultName = (document.getElementById("rouletteResultName")?.innerText || "2S Roulette").trim();

    const W = 1080;
    const H = 1080;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#fff6f9");
    bg.addColorStop(0.55, "#ffeaf2");
    bg.addColorStop(1, "#ffd9e7");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const bubbles = [
        [70, 130, 130, "rgba(255,255,255,0.5)"],
        [1020, 250, 100, "rgba(255,255,255,0.45)"],
        [40, 980, 150, "rgba(255,255,255,0.38)"],
        [1010, 1010, 170, "rgba(255,255,255,0.5)"],
    ];
    bubbles.forEach(([x, y, r, color]) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
    });

    const FONT = '"Poppins", "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#d6336c";
    ctx.font = `700 22px ${FONT}`;
    ctx.fillText("TACT.ID  ·  MONOPOLI GEN 12", W / 2, 62);

    ctx.fillStyle = "#241a2e";
    ctx.font = `800 54px ${FONT}`;
    ctx.fillText("2S ROULETTE", W / 2, 126);

    ctx.fillStyle = "#72677d";
    ctx.font = `600 28px ${FONT}`;
    ctx.fillText(resultName, W / 2, 176);

    const panelW = 462;
    const panelH = 600;
    const gap = 24;
    const startX = (W - panelW * 2 - gap) / 2;
    const panelY = 224;

    drawRoulettePanel(ctx, video, startX, panelY, panelW, panelH);
    drawRoulettePanel(ctx, memberImg, startX + panelW + gap, panelY, panelW, panelH);

    // Label di bawah tiap foto
    ctx.fillStyle = "#b23a67";
    ctx.font = `700 24px ${FONT}`;
    ctx.fillText("KAMU", startX + panelW / 2, panelY + panelH + 42);
    ctx.fillText("MEMBER", startX + panelW + gap + panelW / 2, panelY + panelH + 42);

    // ===== WATERMARK =====
    // 1) Watermark diagonal berulang di atas foto, supaya hasil capture
    //    tidak bisa dipakai ulang tanpa meninggalkan identitas TACT.id.
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-Math.PI / 7.5);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(214, 51, 108, 0.085)";
    ctx.font = `800 44px ${FONT}`;
    for (let row = -3; row <= 3; row++) {
        const cols = row % 2 === 0 ? 4 : 3;
        const stepX = 360;
        const rowY = row * 190;
        for (let col = 0; col < cols; col++) {
            const offsetX = (col - (cols - 1) / 2) * stepX;
            ctx.fillText("TACT.ID", offsetX, rowY);
        }
    }
    ctx.restore();

    // 2) Badge brand di pojok kiri atas
    const badgeX = 40;
    const badgeY = 32;
    const badgeW = 214;
    const badgeH = 58;
    roundRectPath(ctx, badgeX, badgeY, badgeW, badgeH, 29);
    ctx.fillStyle = "rgba(214, 51, 108, 0.12)";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(214, 51, 108, 0.35)";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(badgeX + 34, badgeY + badgeH / 2, 12, 0, Math.PI * 2);
    ctx.fillStyle = "#d6336c";
    ctx.fill();

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#b02a5d";
    ctx.font = `800 23px ${FONT}`;
    ctx.fillText("tact.id", badgeX + 56, badgeY + 21);
    ctx.fillStyle = "#c15684";
    ctx.font = `600 12px ${FONT}`;
    ctx.fillText("ORIGINAL CAPTURE", badgeX + 56, badgeY + 41);

    // 3) Badge kecil di pojok kanan atas
    ctx.textAlign = "right";
    ctx.fillStyle = "#d6336c";
    ctx.font = `700 18px ${FONT}`;
    ctx.fillText("GEN 12", W - 44, 46);
    ctx.fillStyle = "#a08fa8";
    ctx.font = `600 13px ${FONT}`;
    ctx.fillText("2S ROULETTE", W - 44, 70);

    ctx.textAlign = "center";

    ctx.fillStyle = "#241a2e";
    ctx.font = `600 24px ${FONT}`;
    ctx.fillText("Coba 2S Roulette di Monopoli Gen 12", W / 2, 940);

    ctx.fillStyle = "#d6336c";
    ctx.font = `800 28px ${FONT}`;
    ctx.fillText(`${publicShareHost()}/game/monopoli`, W / 2, 986);

    ctx.fillStyle = "#a08fa8";
    ctx.font = `500 19px ${FONT}`;
    ctx.fillText("TACT.id · Fansite Jazzlyn Trisha", W / 2, 1034);

    rouletteCaptureUrl = canvas.toDataURL("image/png");

    const stage = document.getElementById("rouletteCaptureStage");
    const preview = document.getElementById("rouletteCapturePreview");
    const retake = document.getElementById("rouletteRetakeBtn");
    const download = document.getElementById("rouletteDownloadBtn");

    if (stage) stage.style.display = "none";
    if (preview) {
        preview.src = rouletteCaptureUrl;
        preview.style.display = "block";
    }
    if (retake) retake.style.display = "inline-flex";
    if (download) {
        download.disabled = false;
        download.style.display = "inline-flex";
    }
}

function retakeRoulettePhoto() {
    resetRouletteCapture();
}

function downloadRoulettePhoto() {
    if (!rouletteCaptureUrl) return;
    const a = document.createElement("a");
    a.href = rouletteCaptureUrl;
    a.download = "2s-roulette.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
}

/* ======================= CLOSE RESULT ======================= */
function closeRouletteResult() {
    let video = document.getElementById("cameraPreview");

    // Matikan kamera
    if (video.srcObject) {
        video.srcObject.getTracks().forEach(t => t.stop());
        video.srcObject = null;
    }

    document.getElementById("rouletteResultPopup").style.display = "none";
    resetRouletteCapture();
    nextTurn();
}

/* ======================= PLAY IDN LIVE ======================= */
function playIdn(show) {
    // tutup semua popup pilih video
    document.getElementById("idnMainSelect").style.display = "none";
    document.getElementById("idnMakanSelect").style.display = "none";
    document.getElementById("idnMasakSelect").style.display = "none";

    let url = "";

    if (show === "main") url = "https://www.youtube.com/embed/fUC1zkADUsg";
    if (show === "makan") url = "https://www.youtube.com/embed/adCiwDTkb_Y";
    if (show === "masak") url = "https://www.youtube.com/embed/WRQt6fbdcv8";

    document.getElementById("videoFrame").src = url;
    document.getElementById("videoPopup").style.display = "block";
}

function closeVideoPopup() {
    document.getElementById("videoFrame").src = "";
    document.getElementById("videoPopup").style.display = "none";
    nextTurn();
}

function openIdnMainSelect() {
    document.getElementById("idnMainSelect").style.display = "block";
}

function closeIdnMainSelect() {
    document.getElementById("idnMainSelect").style.display = "none";
}

function openIdnMakanSelect() {
    document.getElementById("idnMakanSelect").style.display = "block";
}

function closeIdnMakanSelect() {
    document.getElementById("idnMakanSelect").style.display = "none";
}

function openIdnMasakSelect() {
    document.getElementById("idnMasakSelect").style.display = "block";
}

function closeIdnMasakSelect() {
    document.getElementById("idnMasakSelect").style.display = "none";
}

let selectedMember = "";

const memberImages = {
    "Aralie": "/images/aralie2sr.jpg",
    "Lily": "/images/lily2sr.jpg",
    "Delynn": "/images/delynn2sr.jpg",
    "Trisha": "/images/trisha2sr.jpg",
    "Moreen": "/images/moreen2sr.jpg",
    "Shasa": "/images/shasa2sr.jpg",
    "Erine": "/images/erine2sr.jpg",
    "Oline": "/images/oline2sr.jpg",
    "Kimmy": "/images/kimmy2sr.jpg",
    "Regie": "/images/regie2sr.jpg",
    "Lana": "/images/lana2sr.jpg",
    "Nala": "/images/nala2sr.jpg",
    "Nachia": "/images/nachia2sr.jpg",
    "Fritzy": "/images/fritzy2sr.jpg",
    "Ribka": "/images/ribka2sr.jpg",
    "Levi": "/images/levi2sr.jpg",
    "Nayla": "/images/nayla2sr.jpg"
};

// buka popup pilih member
function openPopupPilihMember() {
    document.getElementById("popupPilihMember").style.display = "flex";
}

// setelah user pilih member → tampil popup hasil
function tampil2SMember() {
    let select = document.getElementById("memberSelect");
    selectedMember = select.value;

    if(!selectedMember) {
        __alert("Pilih member dulu!");
        return;
    }

    // tutup popup pilih member
    document.getElementById("popupPilihMember").style.display = "none";

    // set judul & foto member
    document.getElementById("rouletteResultName").innerText = "2S " + selectedMember;
    document.getElementById("memberPhoto").src = memberImages[selectedMember];

    // reset tampilan capture untuk sesi baru
    resetRouletteCapture();

    // tampil popup hasil
    document.getElementById("rouletteResultPopup").style.display = "flex";

    // buka kamera live
    const video = document.getElementById("cameraPreview");
    if(navigator.mediaDevices && navigator.mediaDevices.getUserMedia){
        navigator.mediaDevices.getUserMedia({ video:true })
        .then(stream => video.srcObject = stream)
        .catch(err => console.log("Camera error: ", err));
    }
}

// tutup popup hasil 2S
function close2SPopup(){
    document.getElementById("rouletteResultPopup").style.display = "none";

    // hentikan kamera
    const video = document.getElementById("cameraPreview");
    if(video.srcObject){
        video.srcObject.getTracks().forEach(track => track.stop());
        video.srcObject = null;
    }

    resetRouletteCapture();
    nextTurn(); // lanjut giliran berikutnya
}

// Siapkan audio
let bgMusic = __audio("/audio/bm.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.5;

// Mulai musik setelah klik pertama user
__bodyAdd("click", function startMusic() {
    if (bgMusic.paused) {
        bgMusic.play().catch(err => console.log(err));
    }
    document.body.removeEventListener("click", startMusic);
});



  const __api = {}
  try { __api.showCPU = showCPU } catch (e) { /* nested/!defined */ }
  try { __api.showMultiplayer = showMultiplayer } catch (e) { /* nested/!defined */ }
  try { __api.startCPU = startCPU } catch (e) { /* nested/!defined */ }
  try { __api.resetMenu = resetMenu } catch (e) { /* nested/!defined */ }
  try { __api.startMultiplayer = startMultiplayer } catch (e) { /* nested/!defined */ }
  try { __api.rollDice = rollDice } catch (e) { /* nested/!defined */ }
  try { __api.confirmBuy = confirmBuy } catch (e) { /* nested/!defined */ }
  try { __api.closeBuyPopup = closeBuyPopup } catch (e) { /* nested/!defined */ }
  try { __api.theaterAction = theaterAction } catch (e) { /* nested/!defined */ }
  try { __api.closeTheaterPopup = closeTheaterPopup } catch (e) { /* nested/!defined */ }
  try { __api.iceAction = iceAction } catch (e) { /* nested/!defined */ }
  try { __api.closeIcePopup = closeIcePopup } catch (e) { /* nested/!defined */ }
  try { __api.idnAction = idnAction } catch (e) { /* nested/!defined */ }
  try { __api.closeIdnPopup = closeIdnPopup } catch (e) { /* nested/!defined */ }
  try { __api.arenaAction = arenaAction } catch (e) { /* nested/!defined */ }
  try { __api.closeArenaPopup = closeArenaPopup } catch (e) { /* nested/!defined */ }
  try { __api.jailPay = jailPay } catch (e) { /* nested/!defined */ }
  try { __api.jailRollDouble = jailRollDouble } catch (e) { /* nested/!defined */ }
  try { __api.jailWaitTurn = jailWaitTurn } catch (e) { /* nested/!defined */ }
  try { __api.useJailCard = useJailCard } catch (e) { /* nested/!defined */ }
  try { __api.fxAction = fxAction } catch (e) { /* nested/!defined */ }
  try { __api.closeFxPopup = closeFxPopup } catch (e) { /* nested/!defined */ }
  try { __api.showLoanOptions = showLoanOptions } catch (e) { /* nested/!defined */ }
  try { __api.showDebtOptions = showDebtOptions } catch (e) { /* nested/!defined */ }
  try { __api.closeBankPopup = closeBankPopup } catch (e) { /* nested/!defined */ }
  try { __api.bankLoan = bankLoan } catch (e) { /* nested/!defined */ }
  try { __api.backToBankStep1 = backToBankStep1 } catch (e) { /* nested/!defined */ }
  try { __api.payDebt = payDebt } catch (e) { /* nested/!defined */ }
  try { __api.payTax = payTax } catch (e) { /* nested/!defined */ }
  try { __api.claimTaxGift = claimTaxGift } catch (e) { /* nested/!defined */ }
  try { __api.closeFreeMovePopup = closeFreeMovePopup } catch (e) { /* nested/!defined */ }
  try { __api.closeDanaUmumPopup = closeDanaUmumPopup } catch (e) { /* nested/!defined */ }
  try { __api.closeKesempatanPopup = closeKesempatanPopup } catch (e) { /* nested/!defined */ }
  try { __api.payRentFine = payRentFine } catch (e) { /* nested/!defined */ }
  try { __api.confirmTakeover = confirmTakeover } catch (e) { /* nested/!defined */ }
  try { __api.skipTakeover = skipTakeover } catch (e) { /* nested/!defined */ }
  try { __api.closeStealPopup = closeStealPopup } catch (e) { /* nested/!defined */ }
  try { __api.closeSellAssetPopup = closeSellAssetPopup } catch (e) { /* nested/!defined */ }
  try { __api.playShow = playShow } catch (e) { /* nested/!defined */ }
  try { __api.closeShowSelectPopup = closeShowSelectPopup } catch (e) { /* nested/!defined */ }
  try { __api.closeVideoPopup = closeVideoPopup } catch (e) { /* nested/!defined */ }
  try { __api.spinRoulette = spinRoulette } catch (e) { /* nested/!defined */ }
  try { __api.captureRoulettePhoto = captureRoulettePhoto } catch (e) { /* nested/!defined */ }
  try { __api.retakeRoulettePhoto = retakeRoulettePhoto } catch (e) { /* nested/!defined */ }
  try { __api.downloadRoulettePhoto = downloadRoulettePhoto } catch (e) { /* nested/!defined */ }
  try { __api.resetRouletteCapture = resetRouletteCapture } catch (e) { /* nested/!defined */ }
  try { __api.closeRoulettePopup = closeRoulettePopup } catch (e) { /* nested/!defined */ }
  try { __api.closeRouletteResult = closeRouletteResult } catch (e) { /* nested/!defined */ }
  try { __api.playIdn = playIdn } catch (e) { /* nested/!defined */ }
  try { __api.closeIdnMainSelect = closeIdnMainSelect } catch (e) { /* nested/!defined */ }
  try { __api.closeIdnMakanSelect = closeIdnMakanSelect } catch (e) { /* nested/!defined */ }
  try { __api.closeIdnMasakSelect = closeIdnMasakSelect } catch (e) { /* nested/!defined */ }
  try { __api.tampil2SMember = tampil2SMember } catch (e) { /* nested/!defined */ }
  try { __api.close2SPopup = close2SPopup } catch (e) { /* nested/!defined */ }
  try { __api.startGame = startGame } catch (e) { /* nested/!defined */ }
  try { __api.setupPlayers = setupPlayers } catch (e) { /* nested/!defined */ }
  try { __api.makeToken = makeToken } catch (e) { /* nested/!defined */ }
  try { __api.moveTokenTo = moveTokenTo } catch (e) { /* nested/!defined */ }
  try { __api.movePlayer = movePlayer } catch (e) { /* nested/!defined */ }
  try { __api.nextTurn = nextTurn } catch (e) { /* nested/!defined */ }
  try { __api.updateHUDVisibility = updateHUDVisibility } catch (e) { /* nested/!defined */ }
  try { __api.checkTurn = checkTurn } catch (e) { /* nested/!defined */ }
  try { __api.highlightHUD = highlightHUD } catch (e) { /* nested/!defined */ }
  try { __api.updatePropertyStar = updatePropertyStar } catch (e) { /* nested/!defined */ }
  try { __api.checkProperty = checkProperty } catch (e) { /* nested/!defined */ }
  try { __api.openBuyPopup = openBuyPopup } catch (e) { /* nested/!defined */ }
  try { __api.buyProperty = buyProperty } catch (e) { /* nested/!defined */ }
  try { __api.cpuBuyDecision = cpuBuyDecision } catch (e) { /* nested/!defined */ }
  try { __api.payRent = payRent } catch (e) { /* nested/!defined */ }
  try { __api.updateAllHUD = updateAllHUD } catch (e) { /* nested/!defined */ }
  try { __api.cpuPickRandom = cpuPickRandom } catch (e) { /* nested/!defined */ }
  try { __api.openTheaterPopup = openTheaterPopup } catch (e) { /* nested/!defined */ }
  try { __api.openIcePopup = openIcePopup } catch (e) { /* nested/!defined */ }
  try { __api.openIdnPopup = openIdnPopup } catch (e) { /* nested/!defined */ }
  try { __api.openArenaPopup = openArenaPopup } catch (e) { /* nested/!defined */ }
  try { __api.sendToJail = sendToJail } catch (e) { /* nested/!defined */ }
  try { __api.openJailPopup = openJailPopup } catch (e) { /* nested/!defined */ }
  try { __api.closeJailPopup = closeJailPopup } catch (e) { /* nested/!defined */ }
  try { __api.openFxPopup = openFxPopup } catch (e) { /* nested/!defined */ }
  try { __api.openBankPopup = openBankPopup } catch (e) { /* nested/!defined */ }
  try { __api.cpuBankAction = cpuBankAction } catch (e) { /* nested/!defined */ }
  try { __api.openTaxPopup = openTaxPopup } catch (e) { /* nested/!defined */ }
  try { __api.openGiftTaxPopup = openGiftTaxPopup } catch (e) { /* nested/!defined */ }
  try { __api.openFreeMovePopup = openFreeMovePopup } catch (e) { /* nested/!defined */ }
  try { __api.freeMoveTo = freeMoveTo } catch (e) { /* nested/!defined */ }
  try { __api.openDanaUmum = openDanaUmum } catch (e) { /* nested/!defined */ }
  try { __api.openKesempatan = openKesempatan } catch (e) { /* nested/!defined */ }
  try { __api.openTakeoverPopup = openTakeoverPopup } catch (e) { /* nested/!defined */ }
  try { __api.openStealMenu = openStealMenu } catch (e) { /* nested/!defined */ }
  try { __api.stealProperty = stealProperty } catch (e) { /* nested/!defined */ }
  try { __api.cpuStealProperty = cpuStealProperty } catch (e) { /* nested/!defined */ }
  try { __api.cpuTakeoverAfterRent = cpuTakeoverAfterRent } catch (e) { /* nested/!defined */ }
  try { __api.cpuJailDecision = cpuJailDecision } catch (e) { /* nested/!defined */ }
  try { __api.chargeMoney = chargeMoney } catch (e) { /* nested/!defined */ }
  try { __api.openSellAssetPopup = openSellAssetPopup } catch (e) { /* nested/!defined */ }
  try { __api.sellAsset = sellAsset } catch (e) { /* nested/!defined */ }
  try { __api.eliminatePlayer = eliminatePlayer } catch (e) { /* nested/!defined */ }
  try { __api.cpuAutoSell = cpuAutoSell } catch (e) { /* nested/!defined */ }
  try { __api.openShowSelectPopup = openShowSelectPopup } catch (e) { /* nested/!defined */ }
  try { __api.openRoulettePopup = openRoulettePopup } catch (e) { /* nested/!defined */ }
  try { __api.startCamera = startCamera } catch (e) { /* nested/!defined */ }
  try { __api.openIdnMainSelect = openIdnMainSelect } catch (e) { /* nested/!defined */ }
  try { __api.openIdnMakanSelect = openIdnMakanSelect } catch (e) { /* nested/!defined */ }
  try { __api.openIdnMasakSelect = openIdnMasakSelect } catch (e) { /* nested/!defined */ }
  try { __api.openPopupPilihMember = openPopupPilihMember } catch (e) { /* nested/!defined */ }
  for (const k in __api) { if (typeof __api[k] !== 'function') delete __api[k] }

  const __noGlobals = ['open','close','name','length','top','self','parent','frames','status','location','document','window','history','navigator','alert','confirm','prompt','print','focus','blur','scroll','stop']
  const __exposed = []
  for (const k in __api) {
    if (__noGlobals.includes(k)) continue
    try { window[k] = __api[k]; __exposed.push([k, __api[k]]) } catch (e) {}
  }

  __api.__destroy = () => {
    __ivs.forEach((id) => clearInterval(id))
    __rafs.forEach((id) => cancelAnimationFrame(id))
    __audios.forEach((a) => { try { a.pause(); a.currentTime = 0 } catch (e) {} })
    __wins.forEach((a) => window.removeEventListener(...a))
    __docs.forEach((a) => {
      if (a[0] === '__body') document.body.removeEventListener(...a.slice(1))
      else document.removeEventListener(...a)
    })
    __exposed.forEach(([k, v]) => { if (window[k] === v) { try { delete window[k] } catch (e) {} } })
  }
  return __api
}
