
// @ts-nocheck
/* Auto-generated from lukisantrisha.html — jangan diedit manual, regenerate via scripts. */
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



    // === 🧠 DATA MEMBER ===
    const members = [
      { name: "Delynn", traits: ["seorang Trainee", "berasal dari gen 12", "sering disebut tante", "identik dengan karakter Batman", "sudah memiliki KTP"] },
      { name: "Nachia", traits: ["seorang Trainee", "berasal dari gen 12", "berusia dibawah 17 tahun", "memiliki rambut yang bondol", "identik dengan hewan panda"] },
      { name: "Marsha", traits: ["seorang member inti", "salah satu member Love 33", "seorang wibu", "sudah memiliki KTP", "menyukai pizza"] },
      { name: "Oline", traits: ["seorang Trainee", "berasal dari gen 12", "pernah menjadi seorang cosplayer", "bisa menari balet", "sudah memiliki KTP"] },
      { name: "Kimmy", traits: ["seorang Trainee", "berasal dari gen 12", "identik dengan hewan hamster", "memiliki rambut yang bondol", "berusia dibawah 17 tahun"] },
      { name: "Ella", traits: ["seorang member inti", "berasal dari gen 10", "merupakan center di generasinya", "sudah memiliki KTP", "pernah mempunyai skandal"] },
      { name: "Lana", traits: ["seorang member inti", "berasal dari gen 12", "sudah memiliki KTP", "dari Bekasi", "identik dengan bulan"] },
      { name: "Alya", traits: ["seorang member inti", "berasal dari gen 11", "identik dengan motor", "sudah memiliki KTP", "pernah menekuni dunia model"] },
      { name: "Amanda", traits: ["seorang member inti", "berasal dari gen 10", "sudah memiliki KTP", "sedang kuliah di Jurusan Arsitektur", "seorang gadis tomboi"] },
      { name: "Christy", traits: ["seorang member inti", "salah satu member Love 33", "yang termuda pada generasinya", "sudah memiliki KTP", "sangat menyukai sushi"] },
      { name: "Anindya", traits: ["seorang member inti", "berasal dari gen 11", "sudah memiliki KTP", "berbadan mungil", "bisa stand up comedy"] },
      { name: "Aurellia", traits: ["seorang member inti", "berasal dari gen 10", "sering disebut coach", "sudah memiliki KTP", "memiliki public speaking yang baik"] },
      { name: "Cathy", traits: ["seorang member inti", "berasal dari gen 11", "berusia dibawah 17 tahun", "dari Surabaya", "merupakan mantan artis cilik"] },
      { name: "Jemima", traits: ["seorang Trainee", "berasal dari gen 13", "berusia dibawah 17 tahun", "dari Lombok", "memiliki muka yang mirip dengan member lain"] },
      { name: "Elin", traits: ["seorang member inti", "berasal dari gen 11", "memiliki garis keturunan Thailand", "sudah memiliki KTP", "menyukai cicak"] },
      { name: "Chelsea", traits: ["seorang member inti", "berasal dari gen 11", "identik dengan hewan kangguru", "berusia dibawah 17 tahun", "pernah menekuni dunia model"] },
      { name: "Nayla", traits: ["seorang Trainee", "berasal dari gen 12", "memiliki garis keturunan Jepang", "menyukai pizza", "sudah memiliki KTP"] },
      { name: "Ribka", traits: ["seorang Trainee", "berasal dari gen 12", "dari Bandung", "berusia dibawah 17 tahun", "memiliki muka yang mirip dengan member lain"] },
      { name: "Auwia", traits: ["seorang Trainee", "berasal dari gen 13", "sudah memiliki KTP", "dari Surabaya", "identik dengan hewan serigala"] },
      { name: "Oniel", traits: ["seorang member inti", "salah satu member Love 33", "sudah memiliki KTP", "bisa stand up comedy", "memiliki keahlian bermain ukulele"] },
      { name: "Cynthia", traits: ["seorang member inti", "berasal dari gen 11", "yang tertua pada generasinya", "sudah memiliki KTP", "sering disebut Bu Dosen"] },
      { name: "Dena", traits: ["seorang member inti", "berasal dari gen 11", "sudah memiliki KTP", "memiliki gigi gingsul", "memiliki kembaran di JKT48"] },
      { name: "Maira", traits: ["seorang Trainee", "berasal dari gen 13", "berusia dibawah 17 tahun", "yang termuda pada generasinya", "memiliki hobi jurnalling"] },
      { name: "Desy", traits: ["seorang member inti", "berasal dari gen 11", "memiliki tahi lalat di lehernya", "sudah memiliki KTP", "memiliki kembaran di JKT48"] },
      { name: "Olla", traits: ["seorang member inti", "salah satu member Love 33", "sudah memiliki KTP", "identik dengan Bebek Panggang Karo", "intel"] },
      { name: "Gia", traits: ["seorang Trainee", "berasal dari gen 13", "pernah mengikuti kompetisi kecantikan", "sudah memiliki KTP", "dari Bekasi"] },
      { name: "Feni", traits: ["seorang member inti", "salah satu member Love 33", "pernah menang sousenkyo", "sudah memiliki KTP", "bergabung dalam grup lain"] },
      { name: "Fiony", traits: ["seorang member inti", "salah satu member Love 33", "memiliki garis keturunan Jepang", "sudah memiliki KTP", "identik dengan semanggi"] },
      { name: "Aralie", traits: ["seorang Trainee", "berasal dari gen 12", "sudah memiliki KTP", "memiliki suara yang indah", "identik dengan bunga yang mekar"] },
      { name: "Freya", traits: ["seorang member inti", "salah satu member Love 33", "sudah memiliki KTP", "pernah bermain dalam sebuah film", "dari Jogjakarta"] },
      { name: "Fritzy", traits: ["seorang member inti", "berasal dari gen 12", "berbadan mungil", "sudah memiliki KTP", "memiliki bakat sulap"] },
      { name: "Gendis", traits: ["seorang member inti", "berasal dari gen 11", "berusia dibawah 17 tahun", "memiliki suara yang indah", "yang termuda pada generasinya"] },
      { name: "Ekin", traits: ["seorang Trainee", "berasal dari gen 13", "pernah bermain dalam sebuah film", "berusia dibawah 17 tahun", "identik dengan hewan ayam"] },
      { name: "Gita", traits: ["seorang member inti", "salah satu member Love 33", "seorang yang dingin", "sudah memiliki KTP", "identik dengan hewan penguin"] },
      { name: "Greesel", traits: ["seorang member inti", "berasal dari gen 11", "menyukai club Barcelona", "sudah memiliki KTP", "member tercepat dipromosikan pada generasinya"] },
      { name: "Eli", traits: ["seorang member inti", "salah satu member Love 33", "dari Bandung", "sudah memiliki KTP", "termasuk keluarga cangcorang"] },
      { name: "Gracie", traits: ["seorang member inti", "berasal dari gen 11", "sudah memiliki KTP", "identik dengan hewan kelinci", "member tercepat dipromosikan pada generasinya"] },
      { name: "Indah", traits: ["seorang member inti", "salah satu member Love 33", "sudah memiliki KTP", "merupakan center lagu Bibir yang Telah Dicuri", "dari Jambi"] },
      { name: "Levi", traits: ["seorang Trainee", "berasal dari gen 12", "berusia dibawah 17 tahun", "pernah menjadi ketua osis", "dari Tangerang"] },
      { name: "Jessi", traits: ["seorang member inti", "salah satu member Love 33", "sering disebut janda", "sudah memiliki KTP", "sedang berkuliah dijurusan Ilmu Komunikasi"] },
      { name: "Trisha", traits: ["seorang Trainee", "berasal dari gen 12", "yang termuda pada generasinya", "memiliki hobi melukis", "berusia dibawah 17 tahun"] },
      { name: "Atin", traits: ["seorang member inti", "salah satu member Love 33", "sering disebut mama", "sudah memiliki KTP", "memiliki 2 anak di JKT48"] },
      { name: "Lulu", traits: ["seorang member inti", "salah satu member Love 33", "sudah memiliki KTP", "pernah mewakili JKT48 dikompetisi nyanyi di Jepang", "identik dengan bulan"] },
      { name: "Erine", traits: ["seorang Trainee", "berasal dari gen 12", "identik dengan hewan bebek", "sudah memiliki KTP", "dari Bekasi"] },
      { name: "Nala", traits: ["seorang Trainee", "berasal dari gen 12", "identik dengan hewan singa", "sudah memiliki KTP", "seorang atlet silat"] },
      { name: "Michie", traits: ["seorang member inti", "berasal dari gen 11", "merupakan center di generasinya", "berusia dibawah 17 tahun", "menyukai club Real Madrid"] },
      { name: "Muthe", traits: ["seorang member inti", "salah satu member Love 33", "sudah memiliki KTP", "termasuk keluarga cangcorang", "identik dengan tomat"] },
      { name: "Raisha", traits: ["seorang member inti", "berasal dari gen 10", "merupakan adik kandung Callie", "sudah memiliki KTP", "gemar bermain game"] },
      { name: "Gracia", traits: ["seorang member inti", "salah satu member Love 33", "seorang kapten", "sudah memiliki KTP", "akan mengadakan konser graduation sebentar lagi"] },
      { name: "Virgi", traits: ["seorang Trainee", "berasal dari gen 13", "dari Bandung", "berusia dibawah 17 tahun", "sering disebut Umi Nanda"] },
      { name: "Lily", traits: ["seorang Trainee", "berasal dari gen 12", "soft spoken", "sudah memiliki KTP", "dikenal dengan member 1000 wajah"] },
      { name: "Rilly", traits: ["seorang Trainee", "berasal dari gen 13", "jamet", "berusia dibawah 17 tahun", "memiliki nama dengan awalan huruf B"] },
      { name: "Lyn", traits: ["seorang member inti", "berasal dari gen 10", "sudah memiliki KTP", "berbadan mungil", "member yang kaya"] },
      { name: "Mikaela", traits: ["seorang Trainee", "berasal dari gen 13", "memiliki seorang ayah fotografer", "sudah memiliki KTP", "memiliki muka yang mirip dengan member lain"] },
      { name: "Intan", traits: ["seorang Trainee", "berasal dari gen 13", "seorang mahasiswa UI", "sudah memiliki KTP", "dari Bogor"] }
    ];

// === DATA & INISIALISASI ===
const allTraits = Array.from(new Set(members.flatMap(m => m.traits)));
let askedTraits = new Set();
let totalQuestions = 0;
const maxQuestions = 20;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");
const startBtn = document.getElementById("startBtn") || null;

const introScreen = document.getElementById("intro");
const gameScreen = document.getElementById("game");
const introStartBtn = document.getElementById("introStartBtn");

introStartBtn.addEventListener("click", () => {
  introScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  startGame(); // langsung mulai game setelah klik "Ayo Mulai!"
});

// === Hitung trait langka untuk pembobotan ===
const traitFreq = {};
allTraits.forEach(t => traitFreq[t] = 0);
members.forEach(m => m.traits.forEach(t => traitFreq[t]++));
const distinctive = {};
members.forEach(m => {
  const sorted = [...m.traits].sort((a,b) => traitFreq[a] - traitFreq[b]);
  distinctive[m.name] = sorted.slice(0, 2); // 2 ciri khas teratas
});

// === Exclusion rules ===
const exclusionRules = {
  "seorang member inti": ["seorang Trainee"],
  "seorang Trainee": ["seorang member inti"],

  "berasal dari gen 10": ["berasal dari gen 11", "berasal dari gen 12", "berasal dari gen 13"],
  "berasal dari gen 11": ["berasal dari gen 10", "berasal dari gen 12", "berasal dari gen 13"],
  "berasal dari gen 12": ["berasal dari gen 10", "berasal dari gen 11", "berasal dari gen 13"],
  "berasal dari gen 13": ["berasal dari gen 10", "berasal dari gen 11", "berasal dari gen 12"],

  "sudah memiliki KTP": ["berusia dibawah 15 tahun", "berusia dibawah 17 tahun"],
  "berusia dibawah 15 tahun": ["sudah memiliki KTP"],
  "berusia dibawah 17 tahun": ["sudah memiliki KTP"],
};

// === Variabel game ===
let candidates = [];
let scores = {};
let availableTraits = [];

let mandatoryQuestions = ["seorang member inti"];
let mandatoryIndex = 0;
let mandatoryMode = true;
let lastAnswerForMemberInti = null;

// kontrol tambahan
let positiveAnswers = 0;
const minPositiveBeforeGuess = 5;
const minQuestionsBeforeGuess = 15;

// NEW: trait yang dipaksa ditanyakan (biasanya ciri khas kandidat teratas)
let forcedTrait = null;

// === START GAME ===
function startGame() {
  candidates = members.map(m => ({ ...m }));
  scores = {};
  members.forEach(m => scores[m.name] = 0);
  askedTraits = new Set();
  totalQuestions = 0;
  availableTraits = [...allTraits].sort(() => Math.random() - 0.5);
  positiveAnswers = 0;

  resultEl.textContent = "";
  if (startBtn) startBtn.classList.add("hidden"); // aman: hanya kalau ada tombolnya
  optionsEl.classList.remove("hidden");

  // setup mandatory
  mandatoryQuestions = ["seorang member inti"];
  mandatoryIndex = 0;
  mandatoryMode = true;
  lastAnswerForMemberInti = null;
  forcedTrait = null;

  // langsung gunakan actuallyAskTrait untuk pertanyaan mandatory pertama
  actuallyAskTrait(mandatoryQuestions[mandatoryIndex]);
}

// === EVENT LISTENER untuk tombol jawaban ===
optionsEl.addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;
  const answer = e.target.dataset.answer;

  if (mandatoryMode) {
    handleMandatoryAnswer(answer);
  } else {
    handleAnswer(answer);
  }
});

// === HANDLE MANDATORY ANSWER (Q1 & Q2) ===
function handleMandatoryAnswer(answer) {
  // trait saat ini didapat dari teks pertanyaan
  const q = questionEl.textContent;
  const match = q.match(/^Apakah dia (.+)\?$/);
  const trait = match ? match[1] : mandatoryQuestions[mandatoryIndex];

  if (!trait) return;

  applyAnswerToCandidates(trait, answer);
  askedTraits.add(trait);

  if (answer === "iya") positiveAnswers++;

  // tentukan nomor pertanyaan yang sedang DITANYAKAN (belum ditambah totalQuestions)
  const displayNumber = totalQuestions + 1;

  // update gambar sesuai pertanyaan ke berapa
  const questionImage = document.getElementById("questionImage");
  if (questionImage) {
    if (displayNumber <= 2) {
      questionImage.src = "/images/trishalukis1.jpg";
    } else if (displayNumber <= 4) {
      questionImage.src = "/images/trishalukis2.jpg";
    } else {
      questionImage.src = "/images/trishalukis3.jpg";
    }
  }

  // setelah gambar benar, baru naikkan penghitung
  totalQuestions++;

  // catat jawaban untuk pertanyaan "seorang member inti"
  if (trait === "seorang member inti") {
    lastAnswerForMemberInti = answer;
  }

  // kalau ini jawaban untuk pertanyaan pertama mandatory
  if (mandatoryIndex === 0) {
    mandatoryIndex++;
    if (lastAnswerForMemberInti === "iya") {
      mandatoryQuestions.push("salah satu member Love 33");
    } else {
      mandatoryQuestions.push("berasal dari gen 12");
    }
    // langsung ajukan pertanyaan mandatory kedua
    actuallyAskTrait(mandatoryQuestions[mandatoryIndex]);
    return;
  }

  // kalau sudah menjawab pertanyaan mandatory kedua
  if (mandatoryIndex === 1) {
    mandatoryMode = false;
    forcedTrait = null;
    askNextQuestion();
    return;
  }
}

// === UTILS: mendapatkan kandidat teratas (by score) ===
function getTopCandidates(limit = 3) {
  const sorted = Object.entries(scores)
    .sort((a,b) => b[1] - a[1])
    .map(s => s[0]);
  return sorted.filter(name => candidates.some(c => c.name === name)).slice(0, limit);
}

// === PICK BEST TRAIT untuk ditanyakan berikutnya ===
function pickBestTrait() {
  if (availableTraits.length === 0) return null;
  const n = candidates.length;
  if (n <= 1) return null;

  // Ambil semua trait yang belum ditanyakan
  let possibleTraits = availableTraits.filter(
    t => !askedTraits.has(t) && !mandatoryQuestions.includes(t)
  );

  // acak daftar trait
  possibleTraits = possibleTraits.sort(() => Math.random() - 0.5);

  // pilih trait paling informatif
  let best = null;
  let bestScore = -Infinity;

  for (const trait of possibleTraits) {
    let countHas = 0;
    for (const c of candidates) if (c.traits.includes(trait)) countHas++;

    const p = countHas / n;
    if (countHas === 0 || countHas === n) continue;

    // Hitung seberapa informatif trait ini
    const score = p * (1 - p) * n + Math.random() * 0.2; // random tiebreaker kecil

    if (score > bestScore) {
      bestScore = score;
      best = trait;
    }
  }

  // Kalau gak ada trait yang ideal, ambil random aja
  if (!best && possibleTraits.length > 0) {
    best = possibleTraits[Math.floor(Math.random() * possibleTraits.length)];
  }

  return best;
}

// === ASK NEXT QUESTION (alur normal setelah mandatory selesai) ===
function askNextQuestion() {
  if (totalQuestions >= maxQuestions) return endGame();

  // jika ada forcedTrait yang belum ditanyakan, tanya dulu
  if (forcedTrait && !askedTraits.has(forcedTrait)) {
    actuallyAskTrait(forcedTrait);
    return;
  }

  // cek apakah boleh menebak (syarat minimal terpenuhi)
  if (
    candidates.length === 1 &&
    totalQuestions >= minQuestionsBeforeGuess &&
    positiveAnswers >= minPositiveBeforeGuess
  ) {
    const top = candidates[0].name;
    const needToAsk = (distinctive[top] || []).some(t => !askedTraits.has(t));
    if (!needToAsk) {
      return showResult(top);
    } else {
      // paksa tanya ciri khas yang belum ditanyakan
      const nextTrait = (distinctive[top] || []).find(t => !askedTraits.has(t));
      if (nextTrait) {
        forcedTrait = nextTrait;
        actuallyAskTrait(forcedTrait);
        return;
      }
    }
  }

  // cek kandidat teratas dan prioritaskan ciri khasnya (random kecil)
  const topCandidates = getTopCandidates(1);
  if (topCandidates.length === 1 && Math.random() < 0.3) { // 30% chance
    const topName = topCandidates[0];
    const unasked = (distinctive[topName] || []).filter(t => !askedTraits.has(t));
    if (unasked.length > 0) {
      forcedTrait = unasked[Math.floor(Math.random() * unasked.length)];
      actuallyAskTrait(forcedTrait);
      return;
    }
  }

  const trait = pickBestTrait();
  if (!trait) return endGame();

  actuallyAskTrait(trait);
}

// === ACTUALLY ASK TRAIT ===
function actuallyAskTrait(trait) {
  if (!trait) return endGame();

  // tandai trait sudah ditanyakan
  askedTraits.add(trait);

  // tetapkan nomor pertanyaan yang AKAN ditanyakan
  const displayNumber = totalQuestions + 1;

  // update teks pertanyaan
  questionEl.textContent = `Apakah dia ${trait}?`;

  // update gambar berdasarkan urutan (sebelum totalQuestions naik)
  const questionImage = document.getElementById("questionImage");
  if (questionImage) {
    if (displayNumber <= 2) {
      questionImage.src = "/images/trishalukis1.jpg";
    } else if (displayNumber <= 4) {
      questionImage.src = "/images/trishalukis2.jpg";
    } else {
      questionImage.src = "/images/trishalukis3.jpg";
    }
  }

  // tombol jawaban
  optionsEl.innerHTML = "";
  const answers = ["iya", "tidak", "tidak tahu", "mungkin", "mungkin tidak"];
  answers.forEach(ans => {
    const btn = document.createElement("button");
    btn.textContent = ans.charAt(0).toUpperCase() + ans.slice(1);
    btn.dataset.answer = ans;
    btn.className = "answer-btn";
    optionsEl.appendChild(btn);
  });

  // BARU naikkan penghitung setelah tampil
  totalQuestions++;
}

// === HANDLE GENERAL ANSWER (setelah mandatory selesai) ===
function handleAnswer(answer) {
  // tentukan trait yang sedang ditanyakan dari teks pertanyaan
  const q = questionEl.textContent;
  const match = q.match(/^Apakah dia (.+)\?$/);
  const currentTrait = match ? match[1] : null;
  if (!currentTrait) return;

  applyAnswerToCandidates(currentTrait, answer);

  if (answer === "iya") positiveAnswers++;

  // clear forcedTrait jika ini trait yg sedang ditanyakan
  if (forcedTrait === currentTrait) forcedTrait = null;

  // jika kandidat kosong, fallback ke top scores
  if (candidates.length === 0) {
    const sortedAll = Object.entries(scores).sort((a,b) => b[1] - a[1]);
    const topNames = sortedAll.slice(0,3).map(s => s[0]);
    candidates = members.filter(m => topNames.includes(m.name));
  }

  // Jangan tebak sebelum minimal pertanyaan dan ciri terpenuhi
  if (
    candidates.length === 1 &&
    totalQuestions >= minQuestionsBeforeGuess &&
    positiveAnswers >= minPositiveBeforeGuess
  ) {
    const top = candidates[0].name;
    const needToAsk = (distinctive[top] || []).some(t => !askedTraits.has(t));
    if (!needToAsk) {
      return showResult(candidates[0].name);
    } else {
      // paksa tanya ciri khas sisa
      forcedTrait = (distinctive[top] || []).find(t => !askedTraits.has(t));
      if (forcedTrait) {
        askNextQuestion();
        return;
      }
    }
  }

  askNextQuestion();
}

// === APPLY ANSWER TO CANDIDATES (scoring & filtering) ===
function applyAnswerToCandidates(trait, answer) {
  const matchScore = 2;
  const distinctiveMatchScore = 3;

  if (answer === "iya") {
    candidates = candidates.filter(c => c.traits.includes(trait));
    candidates.forEach(c => {
      const name = c.name;
      if (distinctive[name]?.includes(trait)) scores[name] += distinctiveMatchScore;
      else scores[name] += matchScore;
    });
    if (exclusionRules[trait]) {
      exclusionRules[trait].forEach(conflict => {
        availableTraits = availableTraits.filter(t => t !== conflict);
      });
    }
  } else if (answer === "tidak") {
    candidates = candidates.filter(c => !c.traits.includes(trait));
    candidates.forEach(c => scores[c.name] += 1);
  } else if (answer === "mungkin") {
    candidates.forEach(c => {
      if (c.traits.includes(trait)) {
        const name = c.name;
        scores[name] += distinctive[name]?.includes(trait) ? 2 : 1;
      }
    });
  } else if (answer === "mungkin tidak") {
    candidates.forEach(c => {
      if (c.traits.includes(trait)) scores[c.name] -= 1;
    });
  } else if (answer === "tidak tahu") {
    // treat as neutral — sedikit penalti kecil pada semua to encourage more info later
    Object.keys(scores).forEach(n => scores[n] += 0.1);
  }

  availableTraits = availableTraits.filter(t => t !== trait);
}

// === SHOW RESULT ===
function showResult(name) {
  optionsEl.classList.add("hidden");
questionEl.innerHTML = `<span class="permainan-selesai">Permainan selesai!</span>`;

  // sembunyikan gambar lukisan trisha biar gak ikut di result
  const questionImage = document.getElementById("questionImage");
  if (questionImage) questionImage.style.display = "none";

  let winner = name;
  if (!winner) {
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    winner = sorted.length ? sorted[0][0] : "Tidak ditemukan";
  }

  const member = members.find(m => m.name === winner);

  let prefix = "";
  if (member && member.traits.includes("salah satu member Love 33")) prefix = "love33";
  else if (member && member.traits.includes("berasal dari gen 10")) prefix = "gen10";
  else if (member && member.traits.includes("berasal dari gen 11")) prefix = "gen11";
  else if (member && member.traits.includes("berasal dari gen 12")) prefix = "gen12";
  else if (member && member.traits.includes("berasal dari gen 13")) prefix = "gen13";
  else prefix = "unknown";

  const imageFile = `/images/${prefix}${winner ? winner.toLowerCase() : "unknown"}.jpg`;

  // 💡 tampilkan hasil tanpa trishalukis & tanpa tingkat keyakinan
  resultEl.innerHTML = `
    Kuas Trisha nggak pernah bohong! Yang kamu pikirkan pasti…<br><br>
    <img src="${imageFile}" alt="${winner}"
         style="width:180px; border-radius:15px;
         box-shadow:0 5px 15px rgba(0,0,0,0.4); margin:10px 0;"><br>
    💖 <b>${winner}</b> 💖<br><br>
    <button id="playAgainBtn"
      style="background:#004080;color:white;padding:12px 25px;
      border:none;border-radius:10px;cursor:pointer;">
      Main Lagi
    </button>
  `;

  // 🔁 tombol main lagi
  document.getElementById("playAgainBtn").addEventListener("click", () => {
    resultEl.innerHTML = "";
    gameScreen.classList.add("hidden");
    introScreen.classList.remove("hidden");

    // munculkan lagi gambar lukisan trisha untuk sesi baru
    if (questionImage) {
      questionImage.style.display = "block";
      questionImage.src = "/images/trishalukis1.jpg";
    }
  });
}

// === END GAME (fallback) ===
function endGame() {
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const winner = sorted[0]
    ? sorted[0][0]
    : (candidates[0]?.name || "Tidak ditemukan");
  showResult(winner);
}
  

  const __api = {}
  try { __api.startGame = startGame } catch (e) { /* nested/!defined */ }
  try { __api.handleMandatoryAnswer = handleMandatoryAnswer } catch (e) { /* nested/!defined */ }
  try { __api.getTopCandidates = getTopCandidates } catch (e) { /* nested/!defined */ }
  try { __api.pickBestTrait = pickBestTrait } catch (e) { /* nested/!defined */ }
  try { __api.askNextQuestion = askNextQuestion } catch (e) { /* nested/!defined */ }
  try { __api.actuallyAskTrait = actuallyAskTrait } catch (e) { /* nested/!defined */ }
  try { __api.handleAnswer = handleAnswer } catch (e) { /* nested/!defined */ }
  try { __api.applyAnswerToCandidates = applyAnswerToCandidates } catch (e) { /* nested/!defined */ }
  try { __api.showResult = showResult } catch (e) { /* nested/!defined */ }
  try { __api.endGame = endGame } catch (e) { /* nested/!defined */ }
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
