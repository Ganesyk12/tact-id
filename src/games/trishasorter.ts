// @ts-nocheck
/* Auto-generated from trishasorter.html — jangan diedit manual, regenerate via scripts. */

// URL publik situs untuk teks share image. Sumber: env `VITE_PUBLIC_URL`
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
  const __iv = (fn, ms) => {
    const id = setInterval(fn, ms)
    __ivs.add(id)
    return id
  }
  const __clrIv = (id) => {
    clearInterval(id)
    __ivs.delete(id)
  }
  const __raf = (fn) => {
    const id = requestAnimationFrame((t) => {
      __rafs.delete(id)
      fn(t)
    })
    __rafs.add(id)
    return id
  }
  const __caf = (id) => {
    cancelAnimationFrame(id)
    __rafs.delete(id)
  }
  const __audio = (src) => {
    const a = new Audio(src)
    __audios.push(a)
    return a
  }
  const __winAdd = (...a) => {
    window.addEventListener(...a)
    __wins.push(a)
  }
  const __docAdd = (...a) => {
    document.addEventListener(...a)
    __docs.push(a)
  }
  const __bodyAdd = (...a) => {
    document.body.addEventListener(...a)
    __docs.push(['__body', ...a])
  }
  const __alert = (msg) => {
    const text = String(msg)
    if (typeof handlers.alert === 'function') handlers.alert(text)
    else window.alert(text)
  }

  const startBtn = document.getElementById('startBtn')
  const jenisFoto = document.getElementById('jenisFoto')
  const tahunFoto = document.getElementById('tahunFoto')
  const allYear = document.getElementById('allYear')
  const switchWrapper = document.getElementById('switchWrapper')
  const filterSection = document.getElementById('filter-section')
  const sorterSection = document.getElementById('sorter-section')
  const resultSection = document.getElementById('result-section')
  const rankingTop3 = document.getElementById('ranking-top3')
  const rankingOthers = document.getElementById('ranking-others')
  const filterInfo = document.getElementById('filter-info')
  const selectedFilters = document.getElementById('selected-filters')
  const progressBar = document.getElementById('progress-bar')
  const progressText = document.getElementById('progress-text')
  const undoBtn = document.getElementById('undoBtn')
  const resultFooter = document.getElementById('result-footer')

  let fotoList = []
  let totalSteps = 0
  let currentStep = 0
  const history = []
  const score = {}
  let lastPair = []
  let currentFilterText = ''

  const defaultTahunOptions = tahunFoto.innerHTML

  // Susun ulang baris hasil saat ukuran layar berubah
  __winAdd('resize', () => {
    if (resultSection.style.display === 'block' && lastOthers.length) {
      renderOthers(lastOthers)
    }
  })

  // ---------------- PHOTO SETS ----------------
  const fotoSets = {
    'Meet and Greet': {
      2024: Array.from({ length: 3 }, (_, i) => `/images/mng24-${i + 1}.jpg`),
      2025: Array.from({ length: 3 }, (_, i) => `/images/mng25-${i + 1}.jpg`),
    },
    'Off Air & On Air': {
      2024: Array.from({ length: 10 }, (_, i) => `/images/off24-${i + 1}.jpg`),
      2025: Array.from({ length: 8 }, (_, i) => `/images/off25-${i + 1}.jpg`),
    },
    Trishelca: {
      2024: Array.from({ length: 11 }, (_, i) => `/images/trishelca24-${i + 1}.jpg`),
      2025: Array.from({ length: 11 }, (_, i) => `/images/trishelca25-${i + 1}.jpg`),
    },
  }

  function getFotos(category, year, allYears) {
    let result = []
    if (category === 'All Photos') {
      Object.keys(fotoSets).forEach((k) => {
        if (allYears) {
          result = result.concat(fotoSets[k]['2024'] || [], fotoSets[k]['2025'] || [])
        } else {
          result = result.concat(fotoSets[k][year] || [])
        }
      })
    } else {
      if (allYears) {
        result = [...(fotoSets[category]['2024'] || []), ...(fotoSets[category]['2025'] || [])]
      } else {
        result = fotoSets[category][year] || []
      }
    }
    return result
  }

  // --- DETEKSI KATEGORI ---
  function getCategoryFromFilename(filename) {
    const name = String(filename).split('/').pop() || String(filename)
    if (name.startsWith('mng')) return 'Meet and Greet'
    if (name.startsWith('trishelca')) return 'Trishelca'
    if (name.startsWith('off')) {
      // on air khusus
      if (
        ['/images/off24-1.jpg', '/images/off24-4.jpg', '/images/off25-8.jpg'].includes(filename)
      ) {
        return 'On Air'
      }
      return 'Off Air'
    }
    return 'Other'
  }

  function setCard(cardElem, foto) {
    const img = cardElem.querySelector('img')
    const label = cardElem.querySelector('.category-label')
    img.src = foto

    const kategori = getCategoryFromFilename(foto)
    label.textContent = kategori
    label.className =
      'category-label ' +
      (kategori === 'Meet and Greet'
        ? 'mng'
        : kategori === 'Off Air'
          ? 'off'
          : kategori === 'On Air'
            ? 'onair'
            : kategori === 'Trishelca'
              ? 'trishelca'
              : 'other')
  }

  function getRandomPair() {
    if (fotoList.length < 2) return null
    let f1, f2
    do {
      f1 = fotoList[Math.floor(Math.random() * fotoList.length)]
      f2 = fotoList[Math.floor(Math.random() * fotoList.length)]
    } while (f1 === f2 || (lastPair.includes(f1) && lastPair.includes(f2)))
    lastPair = [f1, f2]
    return [f1, f2]
  }

  function checkFilters() {
    const hasCategory = !!jenisFoto.value
    const hasYear = !!tahunFoto.value

    if (!hasCategory) {
      tahunFoto.disabled = true
      tahunFoto.value = ''
      allYear.checked = false
      allYear.disabled = true
      switchWrapper.classList.add('disabled')
      tahunFoto.innerHTML = defaultTahunOptions
    } else {
      // Kategori sudah dipilih: toggle All Years langsung bisa dipakai,
      // tidak perlu memilih tahun dulu.
      allYear.disabled = false
      switchWrapper.classList.remove('disabled')
      tahunFoto.disabled = allYear.checked
    }

    startBtn.disabled = !(hasCategory && (hasYear || allYear.checked))
  }

  jenisFoto.addEventListener('change', checkFilters)
  tahunFoto.addEventListener('change', checkFilters)

  allYear.addEventListener('change', () => {
    if (allYear.checked) {
      tahunFoto.innerHTML = `<option value="all" selected>2024 & 2025</option>`
    } else {
      tahunFoto.innerHTML = defaultTahunOptions
    }
    checkFilters()
  })

  startBtn.addEventListener('click', () => {
    const category = jenisFoto.value
    const year = tahunFoto.value === 'all' ? '2024 & 2025' : tahunFoto.value
    const isAllYear = allYear.checked
    filterSection.style.display = 'none'
    sorterSection.style.display = 'block'
    resultSection.style.display = 'none'
    fotoList = getFotos(category, year, isAllYear)
    totalSteps = fotoList.length * 2
    currentStep = 0
    history.length = 0
    lastPair = []
    Object.keys(score).forEach((k) => delete score[k])
    undoBtn.style.display = 'none'
    currentFilterText = `${category}, ${year}`
    selectedFilters.innerHTML = `<span class="filter-tag">${category}</span><span class="filter-tag">${year}</span>`
    showNextPair()
    renderProgress()
  })

  function showNextPair() {
    if (currentStep >= totalSteps) {
      showRanking()
      return
    }
    const pair = getRandomPair()
    if (!pair) return
    setCard(document.getElementById('card1'), pair[0])
    setCard(document.getElementById('card2'), pair[1])
  }

  function renderProgress() {
    let percent = Math.round((currentStep / totalSteps) * 100)
    progressBar.style.width = percent + '%'
    progressText.textContent = percent + '%'
  }

  function pick(action) {
    const [f1, f2] = lastPair
    if (action === 'left') score[f1] = (score[f1] || 0) + 1
    if (action === 'right') score[f2] = (score[f2] || 0) + 1
    if (action === 'tie') {
      score[f1] = (score[f1] || 0) + 1
      score[f2] = (score[f2] || 0) + 1
    }
    history.push({ action, f1, f2 })
    currentStep++
    if (history.length > 0) undoBtn.style.display = 'inline-block'
    renderProgress()
    showNextPair()
  }

  function undoProgress() {
    if (history.length > 0) {
      const last = history.pop()
      const { action, f1, f2 } = last
      if (action === 'left') score[f1]--
      if (action === 'right') score[f2]--
      if (action === 'tie') {
        score[f1]--
        score[f2]--
      }
      currentStep--
      if (history.length === 0) undoBtn.style.display = 'none'
      renderProgress()
      setCard(document.getElementById('card1'), f1)
      setCard(document.getElementById('card2'), f2)
      lastPair = [f1, f2]
    }
  }

  function showRanking() {
    sorterSection.style.display = 'none'
    resultSection.style.display = 'block'
    rankingTop3.innerHTML = ''
    rankingOthers.innerHTML = ''
    filterInfo.textContent = `Filters: ${currentFilterText}`
    let ranking = Object.entries(score).sort((a, b) => b[1] - a[1])
    lastRanking = ranking
    shareDataUrl = null
    sharePromise = null
    if (shareCaptionInput) shareCaptionInput.value = defaultShareCaption()

    const labelOf = (foto) => {
      const kategori = getCategoryFromFilename(foto)
      const labelClass =
        kategori === 'Meet and Greet'
          ? 'mng'
          : kategori === 'Off Air'
            ? 'off'
            : kategori === 'On Air'
              ? 'onair'
              : kategori === 'Trishelca'
                ? 'trishelca'
                : 'other'
      return { kategori, labelClass }
    }

    // Podium: urutan tampil 2 - 1 - 3 (juara 1 di tengah)
    const podiumOrder = ranking.length >= 3 ? [1, 0, 2] : ranking.map((_, i) => i)
    podiumOrder.forEach((idx) => {
      const entry = ranking[idx]
      if (!entry) return
      const [foto] = entry
      const place = idx + 1
      const { kategori, labelClass } = labelOf(foto)

      const div = document.createElement('div')
      div.className = `podium-item podium-item--${place}`
      div.innerHTML = `
          <div class="podium-card">
            <span class="podium-rank">${place}</span>
            <span class="category-label ${labelClass}">${kategori}</span>
            <img src="${foto}" alt="Peringkat ${place}">
          </div>
          <div class="podium-base">#${place}</div>
        `
      rankingTop3.appendChild(div)
    })

    // Sisanya: dibagi rata per baris agar atas/bawah seimbang
    const others = ranking.slice(3).map(([foto], i) => ({
      foto,
      place: i + 4,
      ...labelOf(foto),
    }))
    renderOthers(others)

    if (jenisFoto.value === 'Trishelca') {
      resultFooter.style.display = 'none'
    } else {
      resultFooter.style.display = 'block'
    }
  }

  let lastOthers = []
  let lastRanking = []
  let shareDataUrl = null
  let sharePromise = null

  function columnsForWidth(width) {
    if (width >= 1200) return 9
    if (width >= 1000) return 8
    if (width >= 820) return 7
    if (width >= 680) return 6
    if (width >= 520) return 4
    return 3
  }

  function renderOthers(items) {
    lastOthers = items
    rankingOthers.innerHTML = ''
    if (!items.length) return

    // Bagi ke beberapa baris, jumlah per baris dibuat rata (mis. 17 -> 9 + 8)
    const maxCols = columnsForWidth(window.innerWidth)
    const rowCount = Math.ceil(items.length / maxCols)
    const perRow = Math.ceil(items.length / rowCount)

    for (let start = 0; start < items.length; start += perRow) {
      const row = document.createElement('div')
      row.className = 'others-row'
      items.slice(start, start + perRow).forEach(({ foto, place, kategori, labelClass }) => {
        const div = document.createElement('div')
        div.className = 'other-item'
        div.innerHTML = `
            <div class="category-label ${labelClass}">${kategori}</div>
            <img src="${foto}" alt="Peringkat ${place}">
            <div class="other-rank">#${place}</div>
          `
        row.appendChild(div)
      })
      rankingOthers.appendChild(row)
    }
  }

  // ---------------- SHARE RESULT ----------------
  const SHARE_GAME_PATH = '/game/trishasorter'

  let shareOverlay = null
  let sharePreviewImg = null
  let shareLoading = null
  let shareStatusEl = null
  let shareCaptionInput = null

  function shareGameUrl() {
    return `${PUBLIC_BASE || window.location.origin}${SHARE_GAME_PATH}`
  }

  function defaultShareCaption() {
    return 'My Top 10 Trisha photos from Trisha Sorter! 💗 #TrishaSorter #Trishelca'
  }

  function shareCaption() {
    const typed = shareCaptionInput ? shareCaptionInput.value.trim() : ''
    return typed || defaultShareCaption()
  }

  function roundedPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2)
    ctx.beginPath()
    ctx.moveTo(x + radius, y)
    ctx.lineTo(x + w - radius, y)
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius)
    ctx.lineTo(x + w, y + h - radius)
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h)
    ctx.lineTo(x + radius, y + h)
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius)
    ctx.lineTo(x, y + radius)
    ctx.quadraticCurveTo(x, y, x + radius, y)
    ctx.closePath()
  }

  function topRoundedPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h)
    ctx.beginPath()
    ctx.moveTo(x, y + h)
    ctx.lineTo(x, y + radius)
    ctx.quadraticCurveTo(x, y, x + radius, y)
    ctx.lineTo(x + w - radius, y)
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius)
    ctx.lineTo(x + w, y + h)
    ctx.closePath()
  }

  function drawCover(ctx, img, x, y, w, h) {
    if (!img || !img.width || !img.height) return
    const scale = Math.max(w / img.width, h / img.height)
    const dw = img.width * scale
    const dh = img.height * scale
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh)
  }

  function loadPhoto(src) {
    return new Promise((resolve) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = () => resolve(null)
      img.src = src
    })
  }

  async function buildShareImage() {
    const W = 1080
    const H = 1350
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Canvas tidak didukung')

    const bg = ctx.createLinearGradient(0, 0, 0, H)
    bg.addColorStop(0, '#fff6f9')
    bg.addColorStop(0.55, '#ffeaf2')
    bg.addColorStop(1, '#ffd9e7')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, W, H)

    // Dekorasi lingkaran lembut
    const bubbles = [
      [80, 140, 150, 'rgba(255, 255, 255, 0.5)'],
      [1040, 300, 110, 'rgba(255, 255, 255, 0.45)'],
      [60, 1120, 130, 'rgba(255, 255, 255, 0.42)'],
      [1020, 1210, 180, 'rgba(255, 255, 255, 0.5)'],
      [540, 640, 320, 'rgba(255, 255, 255, 0.22)'],
    ]
    bubbles.forEach(([x, y, r, color]) => {
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fillStyle = color
      ctx.fill()
    })

    const FONT = '"Poppins", "Segoe UI", system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    ctx.fillStyle = '#d6336c'
    ctx.font = `700 22px ${FONT}`
    ctx.fillText('TACT.ID  ·  TRISHA SORTER', W / 2, 74)

    ctx.fillStyle = '#241a2e'
    ctx.font = `800 64px ${FONT}`
    ctx.fillText('My Top 10', W / 2, 142)

    ctx.fillStyle = '#72677d'
    ctx.font = `400 26px ${FONT}`
    ctx.fillText('Hasil sortir foto Trisha favoritku', W / 2, 210)

    const top = lastRanking.slice(0, 3)
    const photos = await Promise.all(top.map(([foto]) => loadPhoto(foto)))

    // Peringkat 4-10 ditampilkan sebagai baris thumbnail di bawah podium
    const extras = lastRanking.slice(3, 10)
    const extraPhotos = await Promise.all(extras.map(([foto]) => loadPhoto(foto)))

    const baseY = 885
    const blocks = [
      {
        place: 1,
        x: 397,
        w: 286,
        cardH: 376,
        blockH: 150,
        from: '#ffd979',
        to: '#e2a400',
        badge: '#e2a400',
      },
      {
        place: 2,
        x: 115,
        w: 248,
        cardH: 325,
        blockH: 110,
        from: '#dde5f1',
        to: '#93a2b8',
        badge: '#94a3b8',
      },
      {
        place: 3,
        x: 717,
        w: 248,
        cardH: 325,
        blockH: 85,
        from: '#eab894',
        to: '#bf7c4c',
        badge: '#bf7c4c',
      },
    ]

    // Alas podium
    blocks.forEach((b) => {
      const topY = baseY - b.blockH
      const grad = ctx.createLinearGradient(0, topY, 0, baseY)
      grad.addColorStop(0, b.from)
      grad.addColorStop(1, b.to)
      topRoundedPath(ctx, b.x, topY, b.w, b.blockH, 18)
      ctx.fillStyle = grad
      ctx.fill()

      ctx.fillStyle = 'rgba(255, 255, 255, 0.94)'
      ctx.font = `800 ${b.place === 1 ? 40 : 33}px ${FONT}`
      ctx.fillText(`#${b.place}`, b.x + b.w / 2, topY + b.blockH * 0.5)
    })

    // Kartu foto
    blocks.forEach((b, i) => {
      if (!top[i]) return
      const cardY = baseY - b.blockH - b.cardH
      const pad = 9

      ctx.save()
      ctx.shadowColor = 'rgba(180, 55, 105, 0.18)'
      ctx.shadowBlur = 26
      ctx.shadowOffsetY = 12
      ctx.fillStyle = '#ffffff'
      roundedPath(ctx, b.x, cardY, b.w, b.cardH, 18)
      ctx.fill()
      ctx.restore()

      const ix = b.x + pad
      const iy = cardY + pad
      const iw = b.w - pad * 2
      const ih = b.cardH - pad * 2

      ctx.save()
      roundedPath(ctx, ix, iy, iw, ih, 12)
      ctx.clip()
      ctx.fillStyle = '#fde7ef'
      ctx.fillRect(ix, iy, iw, ih)
      drawCover(ctx, photos[i], ix, iy, iw, ih)
      ctx.restore()

      // Medali peringkat
      const cx = b.x + b.w / 2
      const cy = cardY
      ctx.beginPath()
      ctx.arc(cx, cy, 28, 0, Math.PI * 2)
      ctx.fillStyle = b.badge
      ctx.fill()
      ctx.lineWidth = 5
      ctx.strokeStyle = '#ffffff'
      ctx.stroke()

      ctx.fillStyle = '#ffffff'
      ctx.font = `800 26px ${FONT}`
      ctx.fillText(String(b.place), cx, cy + 1)
    })

    // Baris 7 foto peringkat 4-10
    if (extras.length) {
      const extraGap = 12
      const extraW = (W - 120 - extraGap * 6) / 7
      const extraCardH = 192
      const extraY = 900
      const rowW = extraW * extras.length + extraGap * (extras.length - 1)
      const startX = (W - rowW) / 2
      const pad = 5

      extras.forEach(([foto], i) => {
        const x = startX + i * (extraW + extraGap)

        ctx.save()
        ctx.shadowColor = 'rgba(180, 55, 105, 0.16)'
        ctx.shadowBlur = 16
        ctx.shadowOffsetY = 8
        ctx.fillStyle = '#ffffff'
        roundedPath(ctx, x, extraY, extraW, extraCardH, 14)
        ctx.fill()
        ctx.restore()

        const ix = x + pad
        const iy = extraY + pad
        const iw = extraW - pad * 2
        const ih = extraCardH - pad * 2

        ctx.save()
        roundedPath(ctx, ix, iy, iw, ih, 9)
        ctx.clip()
        ctx.fillStyle = '#fde7ef'
        ctx.fillRect(ix, iy, iw, ih)
        drawCover(ctx, extraPhotos[i], ix, iy, iw, ih)
        ctx.restore()

        ctx.fillStyle = '#b23a67'
        ctx.font = `700 22px ${FONT}`
        ctx.fillText(`#${i + 4}`, x + extraW / 2, extraY + extraCardH + 22)
      })
    }

    ctx.fillStyle = '#241a2e'
    ctx.font = `600 26px ${FONT}`
    ctx.fillText('Coba dan sortir foto trisha favoritmu disini', W / 2, 1160)

    ctx.fillStyle = '#d6336c'
    ctx.font = `800 32px ${FONT}`
    ctx.fillText(`${publicShareHost()}/game/trishasorter`, W / 2, 1204)

    ctx.fillStyle = '#b23a67'
    ctx.font = `600 24px ${FONT}`
    ctx.fillText('#TrishaSorter   #Trishelca', W / 2, 1248)

    ctx.textAlign = 'right'
    ctx.fillStyle = '#a08fa8'
    ctx.font = `500 20px ${FONT}`
    ctx.fillText('TACT.id · Fansite Jazzlyn Trisha', W - 44, 1318)
    ctx.textAlign = 'center'

    return canvas.toDataURL('image/png')
  }

  function dataUrlToFile(dataUrl, filename) {
    const [head, body] = dataUrl.split(',')
    const match = head.match(/:(.*?);/)
    const mime = match ? match[1] : 'image/png'
    const binary = atob(body)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
    return new File([bytes], filename, { type: mime })
  }

  function downloadShareImage() {
    if (!shareDataUrl) return
    const a = document.createElement('a')
    a.href = shareDataUrl
    a.download = 'trisha-sorter-top10.png'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch (e) {}
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
      return true
    } catch (e) {
      return false
    }
  }

  async function copyShareBundle(text) {
    if (!shareDataUrl) return false
    try {
      if (
        typeof ClipboardItem === 'undefined' ||
        !navigator.clipboard ||
        typeof navigator.clipboard.write !== 'function'
      ) {
        return false
      }
      const image = dataUrlToFile(shareDataUrl, 'trisha-sorter-top10.png')
      await navigator.clipboard.write([
        new ClipboardItem({
          'image/png': image,
          'text/plain': new Blob([text], { type: 'text/plain' }),
        }),
      ])
      return true
    } catch (e) {
      return false
    }
  }

  function setShareStatus(text) {
    if (shareStatusEl) shareStatusEl.textContent = text
  }

  function closeShare() {
    if (!shareOverlay) return
    shareOverlay.hidden = true
  }

  async function openShare() {
    if (!shareOverlay) return
    shareOverlay.hidden = false
    setShareStatus('')
    if (shareCaptionInput && !shareCaptionInput.value.trim()) {
      shareCaptionInput.value = defaultShareCaption()
    }
    if (shareDataUrl) {
      if (sharePreviewImg) sharePreviewImg.src = shareDataUrl
      return
    }

    if (shareLoading) shareLoading.hidden = false
    if (sharePreviewImg) sharePreviewImg.removeAttribute('src')
    try {
      if (!sharePromise) sharePromise = buildShareImage()
      shareDataUrl = await sharePromise
      if (sharePreviewImg) sharePreviewImg.src = shareDataUrl
    } catch (e) {
      sharePromise = null
      setShareStatus('Gagal membuat gambar. Coba lagi ya.')
    } finally {
      if (shareLoading) shareLoading.hidden = true
    }
  }

  async function handleShare(kind) {
    if (!shareDataUrl) return
    setShareStatus('')

    if (kind === 'download') {
      downloadShareImage()
      setShareStatus('Gambar berhasil diunduh.')
      return
    }

    const platform = kind === 'x' ? 'X' : kind === 'instagram' ? 'Instagram' : 'Threads'
    const caption = shareCaption()
    const url = shareGameUrl()
    const file = dataUrlToFile(shareDataUrl, 'trisha-sorter-top10.png')

    const canShareFiles =
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })

    if (canShareFiles) {
      try {
        await navigator.share({ files: [file], text: `${caption}\n${url}` })
        return
      } catch (e) {
        if (e && e.name === 'AbortError') return
      }
    }

    const fullText = `${caption}\n${url}`
    const composeUrl =
      kind === 'x'
        ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(caption)}&url=${encodeURIComponent(url)}`
        : kind === 'threads'
          ? `https://www.threads.net/intent/post?text=${encodeURIComponent(fullText)}`
          : 'https://www.instagram.com/'

    // Salin gambar + caption, lalu buka composer platform.
    // copyShareBundle dipanggil sinkron supaya popup tidak diblokir browser.
    const copyPromise = copyShareBundle(fullText)
    window.open(composeUrl, '_blank', 'noopener,noreferrer')
    const bundleCopied = await copyPromise

    if (!bundleCopied) {
      downloadShareImage()
      await copyText(fullText)
    }

    setShareStatus(
      bundleCopied
        ? `Gambar & caption disalin. Paste gambar di ${platform}, lalu sesuaikan caption.`
        : `Gambar diunduh & caption disalin. Upload manual ke ${platform}.`,
    )
  }

  function setupShare() {
    const restart = resultSection.querySelector('.restart-btn')
    const actions = document.createElement('div')
    actions.className = 'result-actions'

    const shareBtn = document.createElement('button')
    shareBtn.type = 'button'
    shareBtn.className = 'share-result-btn'
    shareBtn.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0-12l-4.5 4.5M12 3l4.5 4.5M5 14v4a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Share Result</span>'
    shareBtn.addEventListener('click', openShare)

    if (restart && restart.parentNode) {
      restart.parentNode.insertBefore(actions, restart)
      actions.appendChild(shareBtn)
      actions.appendChild(restart)
    } else {
      resultSection.appendChild(shareBtn)
    }

    shareOverlay = document.createElement('div')
    shareOverlay.className = 'ts-share-overlay'
    shareOverlay.hidden = true
    shareOverlay.innerHTML = `
      <div class="ts-share-panel" role="dialog" aria-modal="true" aria-label="Share your result">
        <div class="ts-share-head">
          <span class="ts-share-eyebrow">Trisha Sorter</span>
          <h2 class="ts-share-title">Share Your Result</h2>
          <button type="button" class="ts-share-close" aria-label="Tutup">×</button>
        </div>
        <div class="ts-share-preview">
          <div class="ts-share-loading">Menyiapkan gambar…</div>
          <img alt="Preview hasil Trisha Sorter" />
        </div>
        <label class="ts-share-caption">
          <span class="ts-share-caption__label">Caption</span>
          <textarea rows="3" maxlength="280" spellcheck="false"></textarea>
        </label>
        <p class="ts-share-hint">Di HP, gambar + caption + link langsung ikut lewat share sheet. Di desktop, gambar & caption otomatis disalin lalu composer platform dibuka — tinggal paste dan sesuaikan.</p>
        <div class="ts-share-actions">
          <button type="button" class="ts-share-btn ts-share-btn--download" data-share="download">Unduh</button>
          <button type="button" class="ts-share-btn ts-share-btn--x" data-share="x">X</button>
          <button type="button" class="ts-share-btn ts-share-btn--ig" data-share="instagram">Instagram</button>
          <button type="button" class="ts-share-btn ts-share-btn--threads" data-share="threads">Threads</button>
        </div>
        <p class="ts-share-status" role="status"></p>
      </div>
    `
    document.body.appendChild(shareOverlay)

    sharePreviewImg = shareOverlay.querySelector('.ts-share-preview img')
    shareLoading = shareOverlay.querySelector('.ts-share-loading')
    shareStatusEl = shareOverlay.querySelector('.ts-share-status')
    shareCaptionInput = shareOverlay.querySelector('.ts-share-caption textarea')
    if (shareCaptionInput) shareCaptionInput.value = defaultShareCaption()

    // Web Share API & clipboard gambar hanya tersedia di secure context.
    // Akses via http://IP-LAN di HP akan jatuh ke mode unduh.
    if (!window.isSecureContext) {
      const hint = shareOverlay.querySelector('.ts-share-hint')
      if (hint) {
        hint.textContent =
          'Akses lewat HTTP lokal membatasi share langsung. Untuk membagikan gambar dari HP, buka lewat HTTPS (mis. bun run dev:https). Sementara ini gambar bisa diunduh dulu.'
      }
    }

    shareOverlay.addEventListener('click', (e) => {
      if (e.target === shareOverlay) closeShare()
    })
    shareOverlay.querySelector('.ts-share-close').addEventListener('click', closeShare)
    shareOverlay.querySelectorAll('[data-share]').forEach((btn) => {
      btn.addEventListener('click', () => handleShare(btn.dataset.share))
    })
    __docAdd('keydown', (e) => {
      if (e.key === 'Escape' && !shareOverlay.hidden) closeShare()
    })
  }

  setupShare()

  function restartSorter() {
    closeShare()
    shareDataUrl = null
    sharePromise = null
    filterSection.style.display = 'flex'
    sorterSection.style.display = 'none'
    resultSection.style.display = 'none'
    jenisFoto.value = ''
    tahunFoto.innerHTML = defaultTahunOptions
    tahunFoto.disabled = true
    allYear.checked = false
    allYear.disabled = true
    switchWrapper.classList.add('disabled')
    startBtn.disabled = true
  }

  document.getElementById('card1').addEventListener('click', () => pick('left'))
  document.getElementById('card2').addEventListener('click', () => pick('right'))
  document.getElementById('tieBtn').addEventListener('click', () => pick('tie'))
  undoBtn.addEventListener('click', undoProgress)

  checkFilters()

  const __api = {}
  try {
    __api.restartSorter = restartSorter
  } catch (e) {
    /* nested/!defined */
  }
  for (const k in __api) {
    if (typeof __api[k] !== 'function') delete __api[k]
  }

  const __noGlobals = [
    'open',
    'close',
    'name',
    'length',
    'top',
    'self',
    'parent',
    'frames',
    'status',
    'location',
    'document',
    'window',
    'history',
    'navigator',
    'alert',
    'confirm',
    'prompt',
    'print',
    'focus',
    'blur',
    'scroll',
    'stop',
  ]
  const __exposed = []
  for (const k in __api) {
    if (__noGlobals.includes(k)) continue
    try {
      window[k] = __api[k]
      __exposed.push([k, __api[k]])
    } catch (e) {}
  }

  __api.__destroy = () => {
    __ivs.forEach((id) => clearInterval(id))
    __rafs.forEach((id) => cancelAnimationFrame(id))
    __audios.forEach((a) => {
      try {
        a.pause()
        a.currentTime = 0
      } catch (e) {}
    })
    __wins.forEach((a) => window.removeEventListener(...a))
    __docs.forEach((a) => {
      if (a[0] === '__body') document.body.removeEventListener(...a.slice(1))
      else document.removeEventListener(...a)
    })
    __exposed.forEach(([k, v]) => {
      if (window[k] === v) {
        try {
          delete window[k]
        } catch (e) {}
      }
    })
    if (shareOverlay && shareOverlay.parentNode) {
      shareOverlay.parentNode.removeChild(shareOverlay)
    }
    shareOverlay = null
    shareDataUrl = null
  }
  return __api
}
