import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const SRC = path.resolve(process.cwd(), '..', 'home')

function absolutize(s) {
  return s.replace(/([`"'(])(images|audio|video|pdf)\//g, '$1/$2/')
}

const games = [
  { key: 'sapiterbang', comp: 'Sapiterbang', title: 'Sapi Terbang 🐄', emoji: '🐄' },
  { key: 'balon', comp: 'Balon', title: 'Trisha Beli Balon 🎈', emoji: '🎈' },
  { key: 'trishasorter', comp: 'Trishasorter', title: 'Trisha Sorter', emoji: '🖼️' },
  { key: 'lukisantrisha', comp: 'Lukisan', title: 'Lukisan Trisha 🎨', emoji: '🎨' },
  { key: 'monopoli', comp: 'Monopoli', title: 'Monopoli Gen 12 🎲', emoji: '🎲', extras: `
  /* Stub untuk handler yang tak terdefinisi di kode asli (agar tombol tidak error). */
  function closeSellAssetPopup() { const el = document.getElementById('sellAssetPopup'); if (el) el.style.display = 'none' }
  function useJailCard() {
    const el = document.getElementById('jailPopup'); if (el) el.style.display = 'none'
    try { if (typeof players !== 'undefined' && players[currentTurn]) players[currentTurn].inJail = false } catch (e) {}
  }` },
]

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '')
}

function prefixSelector(sel, root) {
  sel = sel.trim()
  if (!sel) return sel
  if (sel.startsWith(':root')) return root + sel.slice(5)
  if (sel === 'body' || sel.startsWith('body')) return root + sel.slice(4)
  if (sel === 'html' || sel.startsWith('html')) return root + sel.slice(4)
  return root + ' ' + sel
}

function prefixCss(css, root) {
  const src = stripComments(css)
  let res = ''
  let idx = 0
  while (idx < src.length) {
    const brace = src.indexOf('{', idx)
    if (brace === -1) {
      res += src.slice(idx)
      break
    }
    const prelude = src.slice(idx, brace).trim()
    let depth = 1
    let j = brace + 1
    while (j < src.length && depth > 0) {
      const c = src[j]
      if (c === '{') depth++
      else if (c === '}') depth--
      j++
    }
    const block = src.slice(brace + 1, j - 1)
    if (prelude.startsWith('@')) {
      const at = prelude.split(/[\s(]/)[0].toLowerCase()
      if (at === '@media' || at === '@supports' || at === '@layer' || at === '@container') {
        res += prelude + ' {\n' + prefixCss(block, root) + '\n}\n'
      } else {
        res += prelude + ' {\n' + block + '\n}\n'
      }
    } else {
      const list = prelude.split(',').map((s) => prefixSelector(s, root)).join(',\n')
      res += list + ' {\n' + block + '\n}\n'
    }
    idx = j
  }
  return res
}

function instrument(code) {
  return code
    .replace(/\bnew Audio\(/g, '__audio(')
    .replace(/\bsetInterval\(/g, '__iv(')
    .replace(/\bclearInterval\(/g, '__clrIv(')
    .replace(/\brequestAnimationFrame\(/g, '__raf(')
    .replace(/\bcancelAnimationFrame\(/g, '__caf(')
    .replace(/\bwindow\.addEventListener\(/g, '__winAdd(')
    .replace(/\bdocument\.body\.addEventListener\(/g, '__bodyAdd(')
    .replace(/\bdocument\.addEventListener\(/g, '__docAdd(')
    .replace(/\balert\(/g, '__alert(')
}

function collectOnclickNames(markup) {
  const names = new Set()
  const re = /onclick="([^"]*)"/g
  let m
  while ((m = re.exec(markup))) {
    const id = m[1].trim().match(/^([A-Za-z_$][\w$]*)/)
    if (id) names.add(id[1])
  }
  return names
}

function collectTopFunctions(code) {
  const names = new Set()
  const re = /^function\s+([A-Za-z_$][\w$]*)\s*\(/gm
  let m
  while ((m = re.exec(code))) names.add(m[1])
  return names
}

for (const g of games) {
  const file = path.join(SRC, `${g.key}.html`)
  const html = fs.readFileSync(file, 'utf8')

  const styleMatch = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i)
  const cssRaw = styleMatch ? styleMatch[1] : ''

  // body markup up to first footer
  const bodyStart = html.indexOf('<body')
  const footerIdx = html.indexOf('<footer', bodyStart)
  let markup = html.slice(html.indexOf('>', bodyStart) + 1, footerIdx)
  // drop header block
  markup = markup.replace(/<header[\s\S]*?<\/header>/i, '')
  markup = absolutize(markup).trim()

  // collect onclick names then convert handlers
  const names = collectOnclickNames(markup)
  const markupVue = markup.replace(/onclick="([^"]*)"/g, (_all, expr) => {
    return `@click="api.${expr.trim()}"`
  })

  // scripts (exclude hamburger + floating header)
  const scripts = []
  const re = /<script[^>]*>([\s\S]*?)<\/script>/gi
  let sm
  while ((sm = re.exec(html))) {
    const code = sm[1]
    if (code.includes('navMenu')) continue
    if (code.includes('window.scrollY > 50')) continue
    scripts.push(code)
  }
  const gameCode = absolutize(scripts.join('\n'))

  for (const n of collectTopFunctions(gameCode)) names.add(n)

  const in$trument = instrument(gameCode)
  const nameArr = [...names]
  const nameList = JSON.stringify(nameArr)
  const assignments = nameArr
    .map((n) => `  try { __api.${n} = ${n} } catch (e) { /* nested/!defined */ }`)
    .join('\n')

  const mountFn = `
// @ts-nocheck
/* Auto-generated from ${g.key}.html — jangan diedit manual, regenerate via scripts. */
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
${g.extras ?? ''}

${in$trument}

  const __api = {}
${assignments}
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
`

  fs.writeFileSync(path.join(ROOT, `src/games/${g.key}.ts`), mountFn)

  const rootClass = `g-${g.key}`
  const css = prefixCss(cssRaw, `.${rootClass}`)
  const header = `/* Auto-generated from ${g.key}.html — semua selector di-scope ke .${rootClass} */\n`
  fs.writeFileSync(path.join(ROOT, `src/assets/games/${g.key}.css`), header + css)

  const vue = `<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { mountGame } from '@/games/${g.key}'
import '@/assets/games/${g.key}.css'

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
      <span class="game-view__title">${g.title}</span>
    </div>

    <div class="${rootClass}">
${markupVue
  .split('\n')
  .map((l) => '      ' + l)
  .join('\n')}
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
`

  fs.mkdirSync(path.join(ROOT, 'src/views/game'), { recursive: true })
  fs.writeFileSync(path.join(ROOT, `src/views/game/${g.comp}Game.vue`), vue)

  console.log(`generated: ${g.key}  (markup ${markup.length}b, css ${css.length}b, names ${names.size})`)
}
