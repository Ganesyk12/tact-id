<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  getRekapCategories,
  getRekapCategory,
  getRekapSection,
  type RekapCategory,
  type RekapCategoryBase,
  type RekapPerformance,
  type RekapSectionMeta,
} from '@/lib/api'

const DEFAULT_LIMIT = 25

const categories = ref<RekapCategory[]>([])
const activeKey = ref<string | null>(null)
const category = ref<RekapCategoryBase | null>(null)
const sections = ref<RekapSectionMeta[]>([])

type SectionState = {
  items: RekapPerformance[]
  page: number
  total: number
  totalPages: number
  loading: boolean
}
const sectionState = ref<Record<string, SectionState>>({})

const loading = ref(true)
const detailLoading = ref(false)
const error = ref<string | null>(null)

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

function fmtDate(value: string | null): string {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

function fmtRange(start: string | null, end: string | null): string {
  const a = fmtDate(start)
  const b = fmtDate(end)
  return b ? `${a} – ${b}` : a
}

function songsText(p: RekapPerformance): string {
  return p.songs.map((s) => s.title).join(' · ')
}
function membersText(p: RekapPerformance): string {
  return p.members.map((m) => m.name).join(', ')
}

type Row = {
  label: string
  value: (p: RekapPerformance) => string
  strong?: boolean
  nowrap?: boolean
}

// Kolom tabel mengikuti struktur tiap sub-rekap (section).
const COLUMNS: Record<string, Row[]> = {
  'show/theater': [
    { label: 'Tanggal', value: (p) => fmtDate(p.performedAt), nowrap: true },
    { label: 'Setlist', value: (p) => p.setlist?.title || p.setlistLabel || '', strong: true },
    { label: 'Keterangan', value: (p) => p.stageType ?? '' },
    { label: 'Unit Song', value: songsText },
  ],
  'show/backdancer': [
    { label: 'Tanggal', value: (p) => fmtDate(p.performedAt), nowrap: true },
    { label: 'Keterangan', value: (p) => p.stageType ?? '' },
    { label: 'Setlist', value: (p) => p.setlist?.title || p.setlistLabel || '', strong: true },
    { label: 'Song', value: songsText },
  ],
  'show/special': [
    { label: 'Tanggal', value: (p) => fmtDate(p.performedAt), nowrap: true },
    { label: 'Keterangan', value: (p) => p.stageType ?? '' },
    { label: 'Setlist', value: (p) => p.setlist?.title || p.setlistLabel || '', strong: true },
    { label: 'Bonus Song', value: songsText },
  ],
  'live/idn-live': [
    { label: 'Nama Acara', value: (p) => p.name ?? '', strong: true },
    { label: 'Tanggal', value: (p) => fmtDate(p.performedAt), nowrap: true },
    { label: 'With', value: membersText },
    { label: 'Live', value: (p) => p.channel ?? '' },
  ],
  'live/event-ofc': [
    { label: 'Nama Event OFC', value: (p) => p.name ?? '', strong: true },
    { label: 'Tanggal', value: (p) => fmtDate(p.performedAt), nowrap: true },
  ],
  'offair/offair': [
    { label: 'Off Air', value: (p) => p.stageType ?? '' },
    { label: 'Date', value: (p) => fmtRange(p.performedAt, p.endDate), nowrap: true },
    { label: 'Event', value: (p) => p.name ?? '', strong: true },
    { label: 'Lokasi', value: (p) => p.location ?? '' },
  ],
  'offair/onair': [
    { label: 'On Air', value: (p) => p.stageType ?? '' },
    { label: 'Date', value: (p) => fmtDate(p.performedAt), nowrap: true },
    { label: 'Event', value: (p) => p.name ?? '', strong: true },
  ],
  'konser/concert': [
    { label: 'Tanggal', value: (p) => fmtRange(p.performedAt, p.endDate), nowrap: true },
    { label: 'Event', value: (p) => p.name ?? '', strong: true },
    { label: 'Song', value: songsText },
  ],
}

function columnsFor(categoryKey: string, sectionKey: string): Row[] {
  return COLUMNS[`${categoryKey}/${sectionKey}`] ?? COLUMNS[`${categoryKey}/concert`] ?? []
}

function rowOffset(state: SectionState | undefined): number {
  return ((state?.page ?? 1) - 1) * DEFAULT_LIMIT
}

async function loadSection(key: string, section: string, page: number) {
  const prev = sectionState.value[section]
  sectionState.value[section] = {
    items: prev?.items ?? [],
    page: prev?.page ?? page,
    total: prev?.total ?? 0,
    totalPages: prev?.totalPages ?? 1,
    loading: true,
  }
  try {
    const res = await getRekapSection(key, section, page, DEFAULT_LIMIT)
    sectionState.value[section] = {
      items: res.items,
      page: res.meta.page,
      total: res.meta.total,
      totalPages: res.meta.totalPages,
      loading: false,
    }
  } catch (err) {
    sectionState.value[section] = {
      items: [],
      page,
      total: 0,
      totalPages: 1,
      loading: false,
    }
    error.value = err instanceof Error ? err.message : 'Gagal memuat data rekap'
  }
}

async function select(key: string) {
  if (activeKey.value === key && category.value) return
  activeKey.value = key
  detailLoading.value = true
  error.value = null
  sectionState.value = {}
  try {
    const meta = await getRekapCategory(key)
    category.value = meta.category
    sections.value = meta.sections
    await Promise.all(meta.sections.map((s) => loadSection(key, s.key, 1)))
  } catch (err) {
    category.value = null
    sections.value = []
    error.value = err instanceof Error ? err.message : 'Gagal memuat rekap'
  } finally {
    detailLoading.value = false
  }
}

onMounted(async () => {
  try {
    categories.value = await getRekapCategories()
    const first = categories.value[0]
    if (first) await select(first.key)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat rekap'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="rekap">
    <div v-if="loading" class="rekap__state">Memuat rekap…</div>

    <div v-else-if="error && !category" class="rekap__state rekap__state--error">
      <p>Rekap belum bisa dimuat dari server.</p>
      <p class="rekap__hint">
        Pastikan API berjalan, atau buka arsip PDF di
        <a href="/pdf/show.pdf" target="_blank" rel="noopener">show</a>,
        <a href="/pdf/live.pdf" target="_blank" rel="noopener">live</a>,
        <a href="/pdf/offair.pdf" target="_blank" rel="noopener">off air</a>,
        <a href="/pdf/konser.pdf" target="_blank" rel="noopener">konser</a>.
      </p>
    </div>

    <template v-else>
      <div class="rekap__tabs">
        <button
          v-for="cat in categories"
          :key="cat.key"
          type="button"
          class="rekap__tab"
          :class="{ 'is-active': activeKey === cat.key }"
          @click="select(cat.key)"
        >
          {{ cat.label }}
          <span class="rekap__tab-count">{{ cat.total }}</span>
        </button>
      </div>

      <div v-if="detailLoading" class="rekap__state">Memuat data…</div>

      <div v-else-if="category" class="rekap__body">
        <p v-if="category.description" class="rekap__desc">{{ category.description }}</p>

        <section v-for="section in sections" :key="section.key" class="rekap__section">
          <div class="rekap__section-head">
            <h3 class="rekap__section-title">{{ section.label }}</h3>
            <span class="rekap__section-count">{{ section.total }} data</span>
          </div>

          <div class="rekap__table-wrap">
            <table class="rekap__table">
              <thead>
                <tr>
                  <th class="rekap__th-no">No</th>
                  <th v-for="col in columnsFor(category.key, section.key)" :key="col.label">
                    {{ col.label }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="sectionState[section.key]?.loading" class="rekap__row-state">
                  <td :colspan="columnsFor(category.key, section.key).length + 1">Memuat…</td>
                </tr>
                <tr v-for="(row, i) in sectionState[section.key]?.items ?? []" :key="row.id">
                  <td class="rekap__td-no">
                    {{ rowOffset(sectionState[section.key]) + i + 1 }}
                  </td>
                  <td
                    v-for="col in columnsFor(category.key, section.key)"
                    :key="col.label"
                    :class="{ 'is-strong': col.strong, 'is-nowrap': col.nowrap }"
                  >
                    {{ col.value(row) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div v-if="(sectionState[section.key]?.totalPages ?? 1) > 1" class="rekap__pager">
            <button
              type="button"
              class="rekap__page-btn"
              :disabled="(sectionState[section.key]?.page ?? 1) <= 1"
              @click="
                loadSection(category.key, section.key, (sectionState[section.key]?.page ?? 1) - 1)
              "
            >
              ‹ Sebelumnya
            </button>
            <span class="rekap__page-info">
              Halaman {{ sectionState[section.key]?.page ?? 1 }} /
              {{ sectionState[section.key]?.totalPages ?? 1 }}
            </span>
            <button
              type="button"
              class="rekap__page-btn"
              :disabled="
                (sectionState[section.key]?.page ?? 1) >=
                (sectionState[section.key]?.totalPages ?? 1)
              "
              @click="
                loadSection(category.key, section.key, (sectionState[section.key]?.page ?? 1) + 1)
              "
            >
              Berikutnya ›
            </button>
          </div>
        </section>

        <a
          v-if="category.sourcePdf"
          class="rekap__pdf"
          :href="category.sourcePdf"
          target="_blank"
          rel="noopener"
        >
          ↓ Unduh arsip PDF {{ category.label }}
        </a>
      </div>
    </template>
  </div>
</template>

<style scoped>
.rekap__state {
  padding: 40px 0;
  text-align: center;
  color: var(--muted);
}

.rekap__state--error {
  color: #b23a67;
}

.rekap__hint {
  margin-top: 8px;
  font-size: 13px;
  color: var(--muted);
}

.rekap__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.rekap__tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  color: var(--muted);
  font-size: 13px;
  cursor: pointer;
  transition:
    background 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease;
}

.rekap__tab:hover {
  border-color: var(--accent);
  color: var(--ink);
}

.rekap__tab.is-active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

.rekap__tab-count {
  font-size: 11px;
  padding: 1px 8px;
  border-radius: 999px;
  background: rgba(20, 38, 90, 0.08);
}

.rekap__tab.is-active .rekap__tab-count {
  background: rgba(255, 255, 255, 0.24);
}

.rekap__desc {
  margin-bottom: 24px;
  color: var(--muted);
  line-height: 1.6;
  max-width: 640px;
}

.rekap__section + .rekap__section {
  margin-top: 36px;
}

.rekap__section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.rekap__section-title {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent-strong);
}

.rekap__section-count {
  font-size: 12px;
  color: var(--muted-2);
}

.rekap__table-wrap {
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--surface);
}

.rekap__table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13.5px;
  min-width: 560px;
}

.rekap__table th,
.rekap__table td {
  padding: 11px 14px;
  text-align: left;
  border-bottom: 1px solid var(--line);
  vertical-align: top;
}

.rekap__table thead th {
  position: sticky;
  top: 0;
  background: var(--surface-2);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted-2);
  white-space: nowrap;
}

.rekap__table tbody tr:last-child td {
  border-bottom: 0;
}

.rekap__table tbody tr:hover td {
  background: rgba(74, 118, 200, 0.04);
}

.rekap__row-state td {
  text-align: center;
  color: var(--muted-2);
  font-style: italic;
}

.rekap__td-no,
.rekap__th-no {
  width: 46px;
  color: var(--muted-2);
}

.rekap__table td.is-strong {
  font-weight: 650;
  color: var(--ink);
}

.rekap__table td.is-nowrap {
  white-space: nowrap;
}

.rekap__pager {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 14px;
}

.rekap__page-btn {
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  color: var(--ink);
  font-size: 12.5px;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease;
}

.rekap__page-btn:hover:not(:disabled) {
  border-color: var(--accent);
  background: var(--surface);
}

.rekap__page-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.rekap__page-info {
  font-size: 12.5px;
  color: var(--muted);
}

.rekap__pdf {
  display: inline-block;
  margin-top: 28px;
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  text-decoration: none;
}

.rekap__pdf:hover {
  text-decoration: underline;
}

@media (max-width: 560px) {
  .rekap__table {
    font-size: 12.5px;
  }

  .rekap__table th,
  .rekap__table td {
    padding: 9px 11px;
  }

  .rekap__pager {
    flex-wrap: wrap;
    gap: 10px;
  }
}
</style>
