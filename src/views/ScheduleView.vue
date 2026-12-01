<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import {
  getRekapCategories,
  getSchedule,
  getScheduleYears,
  type RekapCategory,
  type ScheduleEvent,
} from '@/lib/api'
import RekapArchive from '@/components/RekapArchive.vue'

const MONTHS_SHORT = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
]
const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]
const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

const categories = ref<RekapCategory[]>([])
const years = ref<{ year: number; count: number }[]>([])

const year = ref(new Date().getUTCFullYear())
const month = ref(12)
const activeCategory = ref<string>('')
const selectedDay = ref<number | null>(null)

const events = ref<ScheduleEvent[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const eventsByDay = computed(() => {
  const map = new Map<number, ScheduleEvent[]>()
  for (const e of events.value) {
    if (!e.date) continue
    const day = new Date(e.date).getUTCDate()
    const list = map.get(day) ?? []
    list.push(e)
    map.set(day, list)
  }
  return map
})

const cells = computed<(number | null)[]>(() => {
  const first = new Date(Date.UTC(year.value, month.value - 1, 1)).getUTCDay()
  const daysInMonth = new Date(Date.UTC(year.value, month.value, 0)).getUTCDate()
  const out: (number | null)[] = []
  for (let i = 0; i < first; i++) out.push(null)
  for (let d = 1; d <= daysInMonth; d++) out.push(d)
  while (out.length % 7 !== 0) out.push(null)
  return out
})

const weeks = computed(() => {
  const out: (number | null)[][] = []
  for (let i = 0; i < cells.value.length; i += 7) out.push(cells.value.slice(i, i + 7))
  return out
})

const visibleEvents = computed(() => {
  if (selectedDay.value == null) return events.value
  return events.value.filter((e) => e.date && new Date(e.date).getUTCDate() === selectedDay.value)
})

function categoryClass(key: string): string {
  return `mark--${key}`
}

const CATEGORY_LETTER: Record<string, string> = {
  show: 'S',
  live: 'L',
  offair: 'O',
  konser: 'K',
}

function letter(key: string): string {
  return CATEGORY_LETTER[key] ?? '•'
}

function fmtDay(value: string | null): string {
  if (!value) return ''
  const d = new Date(value)
  return `${d.getUTCDate()} ${MONTHS_ID[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

async function load() {
  loading.value = true
  error.value = null
  try {
    events.value = await getSchedule(year.value, month.value, activeCategory.value || undefined)
  } catch (err) {
    events.value = []
    error.value = err instanceof Error ? err.message : 'Gagal memuat schedule'
  } finally {
    loading.value = false
  }
}

function pickYear(e: Event) {
  year.value = Number((e.target as HTMLSelectElement).value)
}

function pickMonth(m: number) {
  if (month.value === m) return
  month.value = m
  selectedDay.value = null
}

function pickCategory(key: string) {
  activeCategory.value = activeCategory.value === key ? '' : key
  selectedDay.value = null
}

function pickDay(day: number) {
  selectedDay.value = selectedDay.value === day ? null : day
}

watch([year, month, activeCategory], load)

onMounted(async () => {
  try {
    const [cats, ys] = await Promise.all([getRekapCategories(), getScheduleYears()])
    categories.value = cats
    years.value = ys
    if (ys[0]) year.value = ys[0].year
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat data'
    loading.value = false
    return
  }
  await load()
})
</script>

<template>
  <main class="schedule page">
    <div class="container">
      <div class="schedule__layout">
        <!-- SISI KIRI: judul + filter -->
        <aside class="schedule__side">
          <p class="schedule__index">05</p>
          <h1 class="schedule__title">Schedule</h1>
          <p class="schedule__desc">
            Rekap penampilan Jazzlyn Trisha — theater show, live, off air, sampai konser.
          </p>

          <ul class="schedule__legend">
            <li
              v-for="cat in categories"
              :key="cat.key"
              class="schedule__legend-item"
              :class="{ 'is-active': activeCategory === cat.key }"
              @click="pickCategory(cat.key)"
            >
              <span class="mark" :class="categoryClass(cat.key)">{{ letter(cat.key) }}</span>
              <span class="schedule__legend-label">{{ cat.label }}</span>
              <span class="schedule__legend-count">{{ cat.total }}</span>
            </li>
          </ul>
        </aside>

        <!-- SISI KANAN: kalender + daftar -->
        <div class="schedule__main">
          <div class="schedule__toolbar">
            <div class="schedule__year">
              <label for="schedule-year">Year</label>
              <select id="schedule-year" :value="year" @change="pickYear">
                <option v-for="y in years" :key="y.year" :value="y.year">
                  {{ y.year }} ({{ y.count }})
                </option>
              </select>
            </div>

            <div class="schedule__months">
              <button
                v-for="(m, i) in MONTHS_SHORT"
                :key="m"
                type="button"
                class="schedule__month"
                :class="{ 'is-active': month === i + 1 }"
                @click="pickMonth(i + 1)"
              >
                {{ m }}
              </button>
            </div>
          </div>

          <div class="schedule__calendar">
            <div class="schedule__weekdays">
              <span v-for="w in WEEKDAYS" :key="w">{{ w }}</span>
            </div>
            <div v-for="(week, wi) in weeks" :key="wi" class="schedule__week">
              <button
                v-for="(day, di) in week"
                :key="di"
                type="button"
                class="schedule__day"
                :class="{
                  'is-empty': day === null,
                  'is-today':
                    day !== null &&
                    year === new Date().getUTCFullYear() &&
                    month === new Date().getUTCMonth() + 1 &&
                    day === new Date().getUTCDate(),
                  'has-events': day !== null && (eventsByDay.get(day)?.length ?? 0) > 0,
                  'is-selected': day !== null && selectedDay === day,
                }"
                :disabled="day === null"
                @click="day !== null && pickDay(day)"
              >
                <span v-if="day !== null" class="schedule__day-num">{{ day }}</span>
                <span v-if="day !== null" class="schedule__marks">
                  <span
                    v-for="(ev, ei) in (eventsByDay.get(day) ?? []).slice(0, 4)"
                    :key="ei"
                    class="mark mark--sm"
                    :class="categoryClass(ev.category)"
                    :title="ev.title"
                  >
                    {{ letter(ev.category) }}
                  </span>
                </span>
              </button>
            </div>
          </div>

          <div class="schedule__list-head">
            <h2>
              {{
                selectedDay
                  ? `${selectedDay} ${MONTHS_ID[month - 1]} ${year}`
                  : MONTHS_ID[month - 1] + ' ' + year
              }}
            </h2>
            <span class="schedule__list-count">{{ visibleEvents.length }} kegiatan</span>
          </div>

          <p v-if="loading" class="schedule__state">Memuat…</p>
          <p v-else-if="error" class="schedule__state schedule__state--error">{{ error }}</p>
          <p v-else-if="!visibleEvents.length" class="schedule__state">
            Tidak ada kegiatan pada periode ini.
          </p>

          <ul v-else class="schedule__events">
            <li v-for="ev in visibleEvents" :key="ev.id" class="event">
              <div class="event__date">
                <span class="event__day">{{ ev.date ? new Date(ev.date).getUTCDate() : '' }}</span>
                <span class="event__month">{{
                  ev.date ? MONTHS_SHORT[new Date(ev.date).getUTCMonth()] : ''
                }}</span>
              </div>
              <div class="event__body">
                <span class="event__badge" :class="categoryClass(ev.category)">
                  {{ ev.categoryLabel }}
                </span>
                <h3 class="event__title">{{ ev.title }}</h3>
                <p class="event__meta">
                  <span v-if="ev.subtitle">{{ ev.subtitle }}</span>
                  <span v-if="ev.location"> · {{ ev.location }}</span>
                  <span v-else-if="ev.channel"> · {{ ev.channel }}</span>
                </p>
                <p v-if="ev.songs.length" class="event__songs">{{ ev.songs.join(' · ') }}</p>
                <p v-if="ev.endDate" class="event__range">s/d {{ fmtDay(ev.endDate) }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- REKAP DETAIL -->
      <section class="schedule__detail">
        <header class="section-head">
          <p class="eyebrow">Detail</p>
          <h2 class="section-title">Rekap <span>Lengkap</span></h2>
        </header>
        <RekapArchive />
      </section>
    </div>
  </main>
</template>

<style scoped>
.schedule__layout {
  display: grid;
  grid-template-columns: minmax(170px, 220px) minmax(0, 1fr);
  gap: clamp(20px, 3vw, 48px);
  align-items: start;
  margin-bottom: clamp(48px, 7vw, 96px);
}

/* ---------- Sisi kiri ---------- */
.schedule__side {
  position: sticky;
  top: 108px;
  align-self: start;
  min-width: 0;
}

.schedule__index {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3em;
  color: var(--accent);
}

.schedule__title {
  margin: 8px 0 14px;
  font-size: clamp(26px, 2.4vw, 40px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  overflow-wrap: break-word;
}

.schedule__desc {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.65;
  margin-bottom: 22px;
}

.schedule__legend {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 18px;
}

.schedule__legend-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid transparent;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease;
}

.schedule__legend-item:hover {
  background: var(--surface-2);
}

.schedule__legend-item.is-active {
  border-color: var(--accent);
  background: var(--surface-2);
}

.schedule__legend-label {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink);
}

.schedule__legend-count {
  margin-left: auto;
  font-size: 11px;
  color: var(--muted-2);
}

/* ---------- Sisi kanan ---------- */
.schedule__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.schedule__year {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.schedule__year label {
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted-2);
}

.schedule__year select {
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  font-size: 13px;
  cursor: pointer;
}

.schedule__months {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.schedule__month {
  padding: 7px 11px;
  border: 0;
  border-radius: 8px;
  background: none;
  color: var(--muted-2);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.schedule__month:hover {
  color: var(--ink);
}

.schedule__month.is-active {
  background: var(--accent);
  color: #fff;
}

.schedule__calendar {
  background: transparent;
  border: 0;
}

.schedule__weekdays,
.schedule__week {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
}

.schedule__weekdays span {
  padding: 6px 4px 10px;
  text-align: center;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--muted-2);
  background: transparent;
  border-bottom: 1px solid var(--line);
}

.schedule__weekdays span:first-child {
  color: var(--rose);
}

.schedule__day {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-height: 54px;
  padding: 10px 4px 8px;
  border: 0;
  border-bottom: 1px solid var(--line);
  background: transparent;
  cursor: pointer;
  transition: background 0.18s ease;
}

.schedule__week:last-child .schedule__day {
  border-bottom: 0;
}

.schedule__day.is-empty {
  background: transparent;
  cursor: default;
}

.schedule__day.has-events:hover {
  background: var(--surface-2);
}

.schedule__day.is-selected {
  background: var(--surface-2);
}

.schedule__day-num {
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1;
  color: var(--muted-2);
}

.schedule__day.has-events .schedule__day-num {
  color: var(--ink);
  font-weight: 700;
}

.schedule__day.is-selected .schedule__day-num {
  color: var(--accent);
}

.schedule__day.is-today .schedule__day-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--accent);
  color: #fff;
  font-size: 11px;
}

.schedule__marks {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 3px;
  min-height: 15px;
}

/* ---------- Daftar event ---------- */
.schedule__list-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin: 34px 0 16px;
}

.schedule__list-head h2 {
  font-size: clamp(20px, 3vw, 30px);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.schedule__list-count {
  font-size: 12px;
  color: var(--muted-2);
}

.schedule__state {
  padding: 28px 0;
  color: var(--muted);
  font-size: 14px;
}

.schedule__state--error {
  color: #b23a67;
}

.schedule__events {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.event {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 18px;
  padding: 18px;
  border-radius: 16px;
  border: 1px solid var(--line);
  background: var(--surface);
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;
}

.event:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.event__date {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: var(--surface-2);
  padding: 10px 6px;
  height: fit-content;
}

.event__day {
  font-size: 24px;
  font-weight: 800;
  line-height: 1;
  color: var(--ink);
}

.event__month {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--muted-2);
}

.event__badge {
  display: inline-block;
  padding: 3px 11px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #fff;
  background: var(--muted-2);
}

.event__title {
  margin: 8px 0 4px;
  font-size: 16px;
  font-weight: 650;
  color: var(--ink);
}

.event__meta {
  font-size: 12.5px;
  color: var(--muted);
}

.event__songs {
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--accent-strong);
}

.event__range {
  margin-top: 4px;
  font-size: 11px;
  color: var(--muted-2);
}

/* ---------- Mark huruf per kategori (ala ITZY) ---------- */
.mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  flex: 0 0 auto;
  background: var(--muted-2);
  color: #fff;
  font-size: 10px;
  font-weight: 800;
  line-height: 1;
}

.mark--sm {
  width: 15px;
  height: 15px;
  font-size: 8.5px;
}

.mark--show {
  background: var(--accent);
}

.mark--live {
  background: var(--rose);
}

.mark--offair {
  background: var(--cyan);
}

.mark--konser {
  background: #cf9026;
}

.event__badge.mark--show {
  background: var(--accent);
}
.event__badge.mark--live {
  background: var(--rose);
}
.event__badge.mark--offair {
  background: var(--cyan);
}
.event__badge.mark--konser {
  background: #cf9026;
}

.schedule__detail {
  border-top: 1px solid var(--line);
  padding-top: clamp(40px, 6vw, 72px);
}

@media (max-width: 900px) {
  .schedule__layout {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .schedule__side {
    position: static;
  }

  .schedule__legend {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 8px;
  }

  .schedule__legend-item {
    flex: 1 1 auto;
    border: 1px solid var(--line);
  }
}

@media (max-width: 560px) {
  .schedule__day {
    min-height: 46px;
    padding: 6px 5px;
  }

  .event {
    grid-template-columns: 52px 1fr;
    gap: 14px;
    padding: 14px;
  }
}
</style>
