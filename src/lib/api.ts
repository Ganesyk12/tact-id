/**
 * Base URL API.
 *
 * Backend (be-vue) selalu men-mount router-nya di prefix `/api`, jadi:
 * - kosong                  -> '/api' (proxy dev Vite / same-origin)
 * - tanpa skema             -> otomatis pakai https:// (mis. "api.tact.id")
 * - domain tanpa path       -> path '/api' otomatis ditambahkan
 *                              ("https://api.tact.id" -> ".../api")
 * - path sendiri            -> dipakai apa adanya
 *                              ("https://api.tact.id/v1")
 */
function resolveApiBase(raw: string | undefined): string {
  const value = (raw ?? '').trim()
  if (!value) return '/api'

  // Path relatif (mis. "/api") → dipakai apa adanya (proxy / same-origin).
  if (value.startsWith('/')) return value.replace(/\/+$/, '') || '/api'

  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`
  const trimmed = withScheme.replace(/\/+$/, '')

  // Domain polos tanpa path -> tambahkan prefix '/api'.
  try {
    const url = new URL(trimmed)
    if (url.pathname === '' || url.pathname === '/') return `${trimmed}/api`
  } catch {
    /* bukan URL valid, pakai apa adanya */
  }
  return trimmed
}

const rawBase = import.meta.env.VITE_API_URL as string | undefined
const BASE = resolveApiBase(rawBase)

export const API_BASE = BASE

export type RekapSong = { id: number; title: string; role: string }
export type RekapMember = { id: number; name: string }
export type RekapSetlist = { id: number; title: string } | null
export type RekapArchiveItem = { key: string; label: string; fileUrl: string }

export type RekapPerformance = {
  id: number
  section: string | null
  theaterType: string | null
  name: string | null
  stageType: string | null
  performedAt: string | null
  endDate: string | null
  location: string | null
  channel: string | null
  note: string | null
  sortOrder: number
  setlist: RekapSetlist
  setlistLabel: string | null
  songs: RekapSong[]
  members: RekapMember[]
}

export type RekapCategoryBase = {
  id: number
  key: string
  label: string
  description: string | null
  sourcePdf: string | null
  archive: RekapArchiveItem[]
}

export type RekapSectionMeta = { key: string; label: string; total: number }

export type RekapTheaterType = { type: string; count: number }

// GET /api/rekap (daftar kategori)
export type RekapCategory = RekapCategoryBase & {
  total: number
  sections: { key: string; label: string }[]
  theaterTypes: RekapTheaterType[]
}

// GET /api/rekap/:key (meta kategori + section tanpa baris)
export type RekapCategoryMeta = {
  category: RekapCategoryBase
  total: number
  sections: RekapSectionMeta[]
}

// GET /api/rekap/:key?section= (satu section, terpaginasi)
export type RekapSectionPage = {
  category: RekapCategoryBase
  section: RekapSectionMeta
  items: RekapPerformance[]
  meta: { total: number; page: number; limit: number; totalPages: number }
}

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) throw new Error(`API ${res.status} ${res.statusText}`)
  return (await res.json()) as T
}

export async function getRekapCategories(): Promise<RekapCategory[]> {
  const data = await apiGet<{ categories: RekapCategory[] }>('/rekap')
  return data.categories
}

export async function getRekapCategory(key: string): Promise<RekapCategoryMeta> {
  return apiGet<RekapCategoryMeta>(`/rekap/${encodeURIComponent(key)}`)
}

export async function getRekapSection(
  key: string,
  section: string,
  page = 1,
  limit = 25,
): Promise<RekapSectionPage> {
  const params = new URLSearchParams({ section, page: String(page), limit: String(limit) })
  return apiGet<RekapSectionPage>(`/rekap/${encodeURIComponent(key)}?${params}`)
}

// ---- Schedule ----
export type ScheduleYear = { year: number; count: number }

export type ScheduleEvent = {
  id: number
  category: string
  categoryLabel: string
  section: string | null
  date: string | null
  endDate: string | null
  title: string
  subtitle: string
  location: string | null
  channel: string | null
  setlist: RekapSetlist
  songs: string[]
  memberCount: number
}

export async function getScheduleYears(): Promise<ScheduleYear[]> {
  const data = await apiGet<{ years: ScheduleYear[] }>('/schedule/years')
  return data.years
}

export async function getSchedule(
  year: number,
  month: number,
  category?: string,
): Promise<ScheduleEvent[]> {
  const params = new URLSearchParams({ year: String(year), month: String(month) })
  if (category) params.set('category', category)
  const data = await apiGet<{ year: number; month: number; events: ScheduleEvent[] }>(
    `/schedule?${params}`,
  )
  return data.events
}

// ---- Events (publik) ----
export type PublicEventCategory = {
  id: number
  key: string | null
  label: string
}

export type PublicEventPerformance = {
  id: number
  name: string | null
  stageType: string | null
  performedAt: string | null
  category: { key: string | null; label: string }
  setlist: { id: number; title: string } | null
}

export type PublicEvent = {
  id: number
  title: string
  imageUrl: string | null
  startsAt: string | null
  endsAt: string | null
  location: string | null
  isPublished: boolean
  category: PublicEventCategory
  performance: PublicEventPerformance | null
}

/** GET /api/events?upcoming=1 */
export async function getEvents(upcoming = false): Promise<PublicEvent[]> {
  const data = await apiGet<{ items: PublicEvent[] }>(`/events${upcoming ? '?upcoming=1' : ''}`)
  return data.items
}

// ---- Kartu event (satu performance = satu tipe event) ----
export type EventPerformanceSession = {
  id: number
  title: string
  imageUrl: string | null
  startsAt: string | null
  endsAt: string | null
  location: string | null
}

export type EventPerformanceCard = {
  id: number
  section: string | null
  name: string | null
  performedAt: string | null
  endDate: string | null
  note: string | null
  category: PublicEventCategory
  events: EventPerformanceSession[]
}

/** GET /api/event-performances — performance dengan note (video-call, meet-greet, 2-shot, ...) */
export async function getEventPerformances(): Promise<EventPerformanceCard[]> {
  const data = await apiGet<{ items: EventPerformanceCard[] }>('/event-performances')
  return data.items
}
