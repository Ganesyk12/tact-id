
// @ts-nocheck
/* Auto-generated from trishasorter.html — jangan diedit manual, regenerate via scripts. */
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



    const startBtn = document.getElementById("startBtn");
    const jenisFoto = document.getElementById("jenisFoto");
    const tahunFoto = document.getElementById("tahunFoto");
    const allYear = document.getElementById("allYear");
    const switchWrapper = document.getElementById("switchWrapper");
    const filterSection = document.getElementById("filter-section");
    const sorterSection = document.getElementById("sorter-section");
    const resultSection = document.getElementById("result-section");
    const rankingTop3 = document.getElementById("ranking-top3");
    const rankingOthers = document.getElementById("ranking-others");
    const filterInfo = document.getElementById("filter-info");
    const selectedFilters = document.getElementById("selected-filters");
    const progressBar = document.getElementById("progress-bar");
    const progressText = document.getElementById("progress-text");
    const undoBtn = document.getElementById("undoBtn");
    const resultFooter = document.getElementById("result-footer");

    let fotoList = [];
    let totalSteps = 0;
    let currentStep = 0;
    const history = [];
    const score = {};
    let lastPair = [];
    let currentFilterText = "";

    const defaultTahunOptions = tahunFoto.innerHTML;

    // ---------------- PHOTO SETS ----------------
    const fotoSets = {
      "Meet and Greet": {
        2024: Array.from({length: 3}, (_, i) => `/images/mng24-${i+1}.jpg`),
        2025: Array.from({length: 3}, (_, i) => `/images/mng25-${i+1}.jpg`)
      },
      "Off Air & On Air": {
        2024: Array.from({length: 10}, (_, i) => `/images/off24-${i+1}.jpg`),
        2025: Array.from({length: 8}, (_, i) => `/images/off25-${i+1}.jpg`)
      },
      "Trishelca": {
        2024: Array.from({length: 11}, (_, i) => `/images/trishelca24-${i+1}.jpg`),
        2025: Array.from({length: 11}, (_, i) => `/images/trishelca25-${i+1}.jpg`)
      }
    };

    function getFotos(category, year, allYears) {
      let result = [];
      if (category === "All Photos") {
        Object.keys(fotoSets).forEach(k => {
          if (allYears) {
            result = result.concat(fotoSets[k]["2024"] || [], fotoSets[k]["2025"] || []);
          } else {
            result = result.concat(fotoSets[k][year] || []);
          }
        });
      } else {
        if (allYears) {
          result = [...(fotoSets[category]["2024"] || []), ...(fotoSets[category]["2025"] || [])];
        } else {
          result = fotoSets[category][year] || [];
        }
      }
      return result;
    }

    // --- DETEKSI KATEGORI ---
    function getCategoryFromFilename(filename) {
      if (filename.startsWith("mng")) return "Meet and Greet";
      if (filename.startsWith("trishelca")) return "Trishelca";
      if (filename.startsWith("off")) {
        // on air khusus
        if (["/images/off24-1.jpg","/images/off24-4.jpg","/images/off25-8.jpg"].includes(filename)) {
          return "On Air";
        }
        return "Off Air";
      }
      return "Other";
    }

    function setCard(cardElem, foto) {
      const img = cardElem.querySelector("img");
      const label = cardElem.querySelector(".category-label");
      img.src = foto;

      const kategori = getCategoryFromFilename(foto);
      label.textContent = kategori;
      label.className = "category-label " + (
        kategori === "Meet and Greet" ? "mng" :
        kategori === "Off Air" ? "off" :
        kategori === "On Air" ? "onair" :
        kategori === "Trishelca" ? "trishelca" : "other"
      );
    }

    function getRandomPair() {
      if (fotoList.length < 2) return null;
      let f1, f2;
      do {
        f1 = fotoList[Math.floor(Math.random() * fotoList.length)];
        f2 = fotoList[Math.floor(Math.random() * fotoList.length)];
      } while (f1 === f2 || (lastPair.includes(f1) && lastPair.includes(f2)));
      lastPair = [f1, f2];
      return [f1, f2];
    }

    function checkFilters() {
      if (jenisFoto.value) {
        tahunFoto.disabled = false;
      } else {
        tahunFoto.disabled = true;
        tahunFoto.value = "";
        allYear.disabled = true;
        allYear.checked = false;
        switchWrapper.classList.add("disabled");
        tahunFoto.innerHTML = defaultTahunOptions;
      }
      if (jenisFoto.value && tahunFoto.value) {
        allYear.disabled = false;
        switchWrapper.classList.remove("disabled");
      } else {
        allYear.disabled = true;
        allYear.checked = false;
        switchWrapper.classList.add("disabled");
      }
      if (jenisFoto.value && (tahunFoto.value || allYear.checked)) {
        startBtn.disabled = false;
      } else {
        startBtn.disabled = true;
      }
    }

    jenisFoto.addEventListener("change", checkFilters);
    tahunFoto.addEventListener("change", checkFilters);

    allYear.addEventListener("change", () => {
      if (allYear.checked) {
        tahunFoto.innerHTML = `<option value="all" selected>2024 & 2025</option>`;
        tahunFoto.disabled = true;
      } else {
        tahunFoto.innerHTML = defaultTahunOptions;
        tahunFoto.disabled = false;
      }
      checkFilters();
    });

    startBtn.addEventListener("click", () => {
      const category = jenisFoto.value;
      const year = tahunFoto.value === "all" ? "2024 & 2025" : tahunFoto.value;
      const isAllYear = allYear.checked;
      filterSection.style.display = "none";
      sorterSection.style.display = "block";
      resultSection.style.display = "none";
      fotoList = getFotos(category, year, isAllYear);
      totalSteps = fotoList.length * 2;
      currentStep = 0;
      history.length = 0;
      lastPair = [];
      Object.keys(score).forEach(k => delete score[k]);
      undoBtn.style.display = "none";
      currentFilterText = `${category}, ${year}`;
      selectedFilters.innerHTML = `<span class="filter-tag">${category}</span><span class="filter-tag">${year}</span>`;
      showNextPair();
      renderProgress();
    });

    function showNextPair() {
      if (currentStep >= totalSteps) {
        showRanking();
        return;
      }
      const pair = getRandomPair();
      if (!pair) return;
      setCard(document.getElementById("card1"), pair[0]);
      setCard(document.getElementById("card2"), pair[1]);
    }

    function renderProgress() {
      let percent = Math.round((currentStep / totalSteps) * 100);
      progressBar.style.width = percent + "%";
      progressText.textContent = percent + "%";
    }

    function pick(action) {
      const [f1, f2] = lastPair;
      if (action === "left") score[f1] = (score[f1] || 0) + 1;
      if (action === "right") score[f2] = (score[f2] || 0) + 1;
      if (action === "tie") { score[f1] = (score[f1] || 0) + 1; score[f2] = (score[f2] || 0) + 1; }
      history.push({action, f1, f2});
      currentStep++;
      if (history.length > 0) undoBtn.style.display = "inline-block";
      renderProgress();
      showNextPair();
    }

    function undoProgress() {
      if (history.length > 0) {
        const last = history.pop();
        const {action, f1, f2} = last;
        if (action === "left") score[f1]--;
        if (action === "right") score[f2]--;
        if (action === "tie") { score[f1]--; score[f2]--; }
        currentStep--;
        if (history.length === 0) undoBtn.style.display = "none";
        renderProgress();
        setCard(document.getElementById("card1"), f1);
        setCard(document.getElementById("card2"), f2);
        lastPair = [f1, f2];
      }
    }

    function showRanking() {
      sorterSection.style.display = "none";
      resultSection.style.display = "block";
      rankingTop3.innerHTML = "";
      rankingOthers.innerHTML = "";
      filterInfo.textContent = `Filters: ${currentFilterText}`;
      let ranking = Object.entries(score).sort((a, b) => b[1] - a[1]);
      ranking.forEach(([foto], i) => {
        const kategori = getCategoryFromFilename(foto);
        const labelClass = (
          kategori === "Meet and Greet" ? "mng" :
          kategori === "Off Air" ? "off" :
          kategori === "On Air" ? "onair" :
          kategori === "Trishelca" ? "trishelca" : "other"
        );
        if (i < 3) {
          const div = document.createElement("div");
          div.className = "top3-item";
          div.innerHTML = `
            <div class="top3-rank">${i+1}</div>
            <div class="category-label ${labelClass}">${kategori}</div>
            <img src="${foto}" alt="Photo ${i+1}">
          `;
          rankingTop3.appendChild(div);
        } else {
          const div = document.createElement("div");
          div.className = "other-item";
          div.innerHTML = `
            <div class="category-label ${labelClass}">${kategori}</div>
            <img src="${foto}" alt="Photo ${i+1}">
            <div class="other-rank">#${i+1}</div>
          `;
          rankingOthers.appendChild(div);
        }
      });

      if (jenisFoto.value === "Trishelca") {
        resultFooter.style.display = "none";
      } else {
        resultFooter.style.display = "block";
      }
    }

    function restartSorter() {
      filterSection.style.display = "block";
      sorterSection.style.display = "none";
      resultSection.style.display = "none";
      jenisFoto.value = "";
      tahunFoto.innerHTML = defaultTahunOptions;
      tahunFoto.disabled = true;
      allYear.checked = false;
      allYear.disabled = true;
      switchWrapper.classList.add("disabled");
      startBtn.disabled = true;
    }

    document.getElementById("card1").addEventListener("click", () => pick("left"));
    document.getElementById("card2").addEventListener("click", () => pick("right"));
    document.getElementById("tieBtn").addEventListener("click", () => pick("tie"));
    undoBtn.addEventListener("click", undoProgress);

    checkFilters();
  

  const __api = {}
  try { __api.restartSorter = restartSorter } catch (e) { /* nested/!defined */ }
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
