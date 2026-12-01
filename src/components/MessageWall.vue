<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

interface Pesan {
  nama: string
  pesan: string
  tanggal?: string
}

const scriptURL =
  'https://script.google.com/macros/s/AKfycbzQoiHGwJa0wZ2rdDFGfg5v9fMpUN0pP5PMd-YL_7vkGD-njU07Uock2vQ7iuxbjfPy/exec'

const nama = ref('')
const pesan = ref('')
const status = ref('')
const statusTone = ref<'ok' | 'error' | ''>('')
const search = ref('')
const semuaPesan = ref<Pesan[]>([])
const loading = ref(true)

const kataTerlarang = [
  'anjing',
  'anjg',
  'ajg',
  'anj',
  'anjir',
  'anjr',
  'anjay',
  'anjy',
  'anjyng',
  'bangsat',
  'bgsat',
  'bgs',
  'goblok',
  'gblk',
  'tolol',
  'tll',
  'bego',
  'bgo',
  'kontol',
  'kntl',
  'memek',
  'mmk',
  'pepek',
  'ppk',
  'ngentot',
  'ngntt',
  'entot',
  'ntot',
  'tai',
  'tae',
  'babi',
  'b4bi',
  'setan',
  's3tan',
  'brengsek',
  'brngsk',
  'kampret',
  'kmpret',
  'kmprt',
  'lonte',
  'lnte',
  'pelacur',
  'placur',
  'coli',
  'bokep',
  'bkep',
  'perek',
  'prek',
  'jelek',
  'jlk',
  'burik',
  'brik',
  'alay',
  'al4y',
  'hina',
  'h1na',
  'norak',
  'nrk',
  'sial',
  'sialan',
  'siall',
  'bangke',
  'bngke',
  'kampungan',
  'kmpngn',
  'sundal',
  'sndl',
  'bodoh',
  'bdh',
  'jijik',
  'njijik',
  'menjijikkan',
  'asu',
  'asuu',
  'asw',
  'asoe',
  'asuh',
  'asux',
  'jancuk',
  'jancok',
  'jancuq',
  'jancux',
  'jck',
  'janc',
  'ndasmu',
  'ndsmu',
  'ndas',
  'pantek',
  'pantik',
  'pntek',
  'pntik',
  'panteq',
  'bacot',
  'bacod',
  'congor',
  'cangkem',
  'kehed',
  'kehd',
  'pukimak',
  'pkmk',
  'kimak',
  'kmk',
  'cuk',
  'cukimak',
  'cukma',
  'cok',
]

function normalisasiTeks(teks: string) {
  return teks
    .toLowerCase()
    .replace(/[@$!.,_~*#^%]/g, '')
    .replace(/0/g, 'o')
    .replace(/1/g, 'i')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/7/g, 't')
    .replace(/8/g, 'b')
    .replace(/\s+/g, ' ')
    .trim()
}

const pesanTampil = computed(() => {
  const q = search.value.toLowerCase()
  if (!q) return semuaPesan.value
  return semuaPesan.value.filter((p) => p.nama.toLowerCase().includes(q))
})

function formatTanggal(t: string | undefined) {
  if (!t) return '—'
  const d = new Date(t)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })
}

async function kirim() {
  const namaAsli = nama.value.trim()
  const pesanAsli = pesan.value.trim()
  if (!namaAsli || !pesanAsli) return

  const norm = normalisasiTeks(pesanAsli)
  const normNama = normalisasiTeks(namaAsli)
  const adaKasar = kataTerlarang.some((kata) => {
    const re = new RegExp(`\\b${kata}\\b`, 'i')
    return re.test(norm) || re.test(normNama)
  })

  if (adaKasar) {
    status.value = '🚫 Pesanmu mengandung kata tidak pantas.'
    statusTone.value = 'error'
    return
  }

  status.value = 'Mengirim...'
  statusTone.value = ''

  const body = new FormData()
  body.append('nama', namaAsli)
  body.append('pesan', pesanAsli)

  try {
    await fetch(scriptURL, { method: 'POST', body })
    status.value = 'Pesan terkirim 💖'
    statusTone.value = 'ok'
    semuaPesan.value.unshift({
      nama: namaAsli,
      pesan: pesanAsli,
      tanggal: new Date().toISOString(),
    })
    nama.value = ''
    pesan.value = ''
  } catch {
    status.value = 'Gagal mengirim pesan 😢'
    statusTone.value = 'error'
  }
}

async function muatPesan() {
  loading.value = true
  try {
    const res = await fetch(`${scriptURL}?action=read`)
    const data = (await res.json()) as Pesan[]
    semuaPesan.value = data.reverse()
  } catch {
    semuaPesan.value = []
  } finally {
    loading.value = false
  }
}

onMounted(muatPesan)
</script>

<template>
  <div class="wall">
    <form class="wall__form" @submit.prevent="kirim">
      <input v-model="nama" type="text" placeholder="Namamu" required />
      <textarea v-model="pesan" placeholder="Pesan untuk Trisha..." required />
      <button class="btn btn--primary" type="submit">Kirim 💖</button>
      <p v-if="status" class="wall__status" :class="`wall__status--${statusTone}`">{{ status }}</p>
    </form>

    <div class="wall__feed-head">
      <h3>
        🌸 Dari Hati yang Sayang Trisha <span>· {{ pesanTampil.length }}</span>
      </h3>
      <input
        v-model="search"
        type="text"
        class="wall__search"
        placeholder="🔍 Cari nama pengirim"
      />
    </div>

    <p v-if="loading" class="wall__empty">Memuat pesan…</p>
    <div v-else-if="pesanTampil.length === 0" class="wall__empty">
      Belum ada pesan yang tampil. Jadilah yang pertama mengirim 💌
    </div>
    <div v-else class="wall__track">
      <article v-for="(p, i) in pesanTampil" :key="i" class="wall__note">
        <div class="wall__note-head">
          <strong>{{ p.nama }}</strong>
          <small>{{ formatTanggal(p.tanggal) }}</small>
        </div>
        <p>{{ p.pesan }}</p>
      </article>
    </div>
  </div>
</template>

<style scoped>
.wall__form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 520px;
  margin: 0 auto 32px;
}

.wall__form input,
.wall__form textarea {
  width: 100%;
  padding: 14px 16px;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  color: var(--ink);
  font-family: inherit;
  font-size: 14px;
  outline: none;
}

.wall__form input:focus,
.wall__form textarea:focus {
  border-color: var(--accent);
}

.wall__form textarea {
  resize: vertical;
  min-height: 110px;
}

.wall__form .btn {
  align-self: center;
}

.wall__status {
  text-align: center;
  font-size: 13px;
  color: var(--muted);
}

.wall__status--ok {
  color: #2f9e5f;
}

.wall__status--error {
  color: #d64545;
}

.wall__feed-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 20px;
}

.wall__feed-head h3 {
  font-size: 16px;
  font-weight: 600;
}

.wall__feed-head h3 span {
  color: var(--muted-2);
  font-weight: 400;
}

.wall__search {
  padding: 11px 16px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  color: var(--ink);
  font-size: 14px;
  outline: none;
  min-width: 220px;
}

.wall__empty {
  text-align: center;
  color: var(--muted);
  padding: 32px 0;
}

.wall__track {
  display: flex;
  gap: 18px;
  overflow-x: auto;
  padding: 6px 4px 20px;
  scroll-snap-type: x mandatory;
}

.wall__track::-webkit-scrollbar {
  height: 8px;
}

.wall__track::-webkit-scrollbar-thumb {
  background: rgba(20, 38, 90, 0.2);
  border-radius: 4px;
}

.wall__note {
  flex: 0 0 min(320px, 80vw);
  min-height: 170px;
  padding: 20px;
  border-radius: 18px;
  background: linear-gradient(180deg, var(--bg-sky), #ffffff);
  border: 1px solid var(--line);
  scroll-snap-align: start;
  transition: transform 0.3s ease;
}

.wall__note:hover {
  transform: translateY(-4px);
}

.wall__note-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}

.wall__note-head strong {
  font-size: 15px;
}

.wall__note-head small {
  font-size: 11px;
  color: var(--muted-2);
}

.wall__note p {
  margin-top: 12px;
  color: var(--muted);
  line-height: 1.55;
  font-size: 14px;
}
</style>
