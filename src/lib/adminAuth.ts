import { API_BASE } from './api'

const SESSION_KEY = 'tact.adminSession'

export type AdminUser = {
  id: number
  email: string
  role: string
}

export type AdminSession = {
  token: string
  expiresAt: string
  user: AdminUser
}

function readSession(): AdminSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const session = JSON.parse(raw) as AdminSession
    if (!session?.token) return null
    if (session.expiresAt && new Date(session.expiresAt).getTime() <= Date.now()) {
      localStorage.removeItem(SESSION_KEY)
      return null
    }
    return session
  } catch {
    return null
  }
}

export function getAdminSession(): AdminSession | null {
  return readSession()
}

export function getAdminUser(): AdminUser | null {
  return readSession()?.user ?? null
}

export function isAdminAuthed(): boolean {
  return readSession() !== null
}

export function setAdminSession(session: AdminSession) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearAdminSession() {
  localStorage.removeItem(SESSION_KEY)
}

/**
 * Pesan error yang jelas kalau API_BASE salah konfigurasi.
 * Cloudflare Pages mengembalikan HTML (index.html) untuk path yang tidak
 * dikenal, jadi response-nya bukan JSON → ini gejala VITE_API_URL salah.
 */
async function apiErrorMessage(res: Response, fallback: string): Promise<string> {
  const contentType = res.headers.get('content-type') ?? ''
  if (contentType.includes('text/html')) {
    return `API tidak mengembalikan JSON (${res.status}). Cek VITE_API_URL — saat ini: "${API_BASE}"`
  }
  try {
    const data = (await res.json()) as { error?: { message?: string } }
    if (data?.error?.message) return data.error.message
  } catch {
    /* ignore */
  }
  return fallback
}

/** Login pakai email + password, simpan token sesi di localStorage. */
export async function adminLogin(email: string, password: string): Promise<AdminUser> {
  const res = await fetch(`${API_BASE}/admin/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  if (!res.ok) {
    throw new Error(await apiErrorMessage(res, `Login gagal (${res.status})`))
  }

  const data = (await res.json()) as {
    token: string
    expiresAt: string
    user: AdminUser
  }

  setAdminSession({ token: data.token, expiresAt: data.expiresAt, user: data.user })
  return data.user
}

/** Admin yang sedang login mengganti passwordnya sendiri. */
export async function changePassword(currentPassword: string, newPassword: string): Promise<void> {
  const session = readSession()
  if (!session) throw new Error('Belum login')

  const res = await fetch(`${API_BASE}/admin/password`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${session.token}`,
    },
    body: JSON.stringify({ currentPassword, newPassword }),
  })

  if (!res.ok) {
    let message = `Gagal memperbarui password (${res.status})`
    try {
      const data = (await res.json()) as { error?: { message?: string } }
      if (data?.error?.message) message = data.error.message
    } catch {
      /* ignore */
    }
    throw new Error(message)
  }
}

/** Cek sesi masih valid di server. */
export async function verifyAdminSession(): Promise<boolean> {
  const session = readSession()
  if (!session) return false

  try {
    const res = await fetch(`${API_BASE}/admin/me`, {
      headers: { authorization: `Bearer ${session.token}` },
    })
    if (!res.ok) {
      if (res.status === 401) clearAdminSession()
      return false
    }
    return true
  } catch {
    return false
  }
}

async function adminRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const session = readSession()
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      ...(init.body ? { 'content-type': 'application/json' } : {}),
      ...(session ? { authorization: `Bearer ${session.token}` } : {}),
      ...(init.headers ?? {}),
    },
  })
  if (!res.ok) {
    const message = await apiErrorMessage(res, `API ${res.status}`)
    if (res.status === 401) clearAdminSession()
    throw new Error(message)
  }
  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}

// ---- Tipe data admin ----
export type AdminStats = {
  wall: { pending: number; approved: number; rejected: number }
  news: number
  scores: number
  gallery: number
}

export type WallMessage = {
  id: number
  name: string
  message: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
  approvedAt: string | null
}

export type BannedWord = { id: number; word: string }

export type Paginated<T> = {
  items: T[]
  meta: { total: number; page: number; limit: number; totalPages: number }
}

export const adminApi = {
  stats: () => adminRequest<AdminStats>('/admin/stats'),
  wall: (status: string, page = 1, limit = 20) =>
    adminRequest<Paginated<WallMessage>>(
      `/admin/wall?status=${encodeURIComponent(status)}&page=${page}&limit=${limit}`,
    ),
  updateWall: (id: number, status: WallMessage['status']) =>
    adminRequest<WallMessage>(`/admin/wall/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  deleteWall: (id: number) => adminRequest<void>(`/admin/wall/${id}`, { method: 'DELETE' }),
  bannedWords: () => adminRequest<{ items: BannedWord[] }>('/admin/banned-words'),
  addBannedWord: (word: string) =>
    adminRequest<BannedWord>('/admin/banned-words', {
      method: 'POST',
      body: JSON.stringify({ word }),
    }),
  deleteBannedWord: (id: number) =>
    adminRequest<void>(`/admin/banned-words/${id}`, { method: 'DELETE' }),
}

// ---- Berita ----
export type NewsTag = { id: number; slug: string; label: string; color: string | null }
export type AdminNewsParagraph = { id: number; body: string; sortOrder: number }
export type AdminNewsPost = {
  id: number
  slug: string
  title: string
  excerpt: string | null
  coverUrl: string | null
  tagId: number | null
  tag: NewsTag | null
  publishedAt: string
  displayNumber: number | null
  status: string
  views: number
  paragraphs: AdminNewsParagraph[]
  _count?: { paragraphs: number }
}

export type NewsInput = {
  title: string
  slug?: string
  excerpt?: string
  coverUrl?: string
  tagId?: number | null
  tagLabel?: string
  status: string
  publishedAt?: string
  displayNumber?: number | null
  paragraphs?: string[]
}

export const adminNewsApi = {
  list: (params: { page?: number; limit?: number; status?: string; q?: string } = {}) => {
    const query = new URLSearchParams()
    if (params.page) query.set('page', String(params.page))
    if (params.limit) query.set('limit', String(params.limit))
    if (params.status) query.set('status', params.status)
    if (params.q) query.set('q', params.q)
    return adminRequest<Paginated<AdminNewsPost>>(`/admin/news?${query}`)
  },
  get: (id: number) => adminRequest<AdminNewsPost>(`/admin/news/${id}`),
  create: (input: NewsInput) =>
    adminRequest<AdminNewsPost>('/admin/news', { method: 'POST', body: JSON.stringify(input) }),
  update: (id: number, input: NewsInput) =>
    adminRequest<AdminNewsPost>(`/admin/news/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(input),
    }),
  remove: (id: number) => adminRequest<void>(`/admin/news/${id}`, { method: 'DELETE' }),
  tags: () => adminRequest<{ items: NewsTag[] }>('/admin/news/tags'),
  createTag: (label: string) =>
    adminRequest<NewsTag>('/admin/news/tags', { method: 'POST', body: JSON.stringify({ label }) }),
}

// ---- Performance (rekap pertunjukan) ----
export type AdminRekapCategory = { id: number; key: string; label: string }
export type AdminSetlist = { id: number; title: string }
export type AdminSong = { id: number; title: string }
export type AdminMember = { id: number; name: string }

export type AdminPerformanceSong = { song: AdminSong; role: string }
export type AdminPerformanceMember = { member: AdminMember }

export type AdminPerformance = {
  id: number
  categoryId: number
  category: AdminRekapCategory
  section: string | null
  theaterType: string | null
  name: string | null
  stageType: string | null
  performedAt: string | null
  endDate: string | null
  location: string | null
  channel: string | null
  note: string | null
  setlistId: number | null
  setlist: AdminSetlist | null
  setlistLabel: string | null
  sortOrder: number
  isPublished: boolean
  songs: AdminPerformanceSong[]
  members: AdminPerformanceMember[]
  _count: { events: number; timelineEvents: number }
}

export type PerformanceMeta = {
  categories: AdminRekapCategory[]
  setlists: AdminSetlist[]
  songs: AdminSong[]
  members: AdminMember[]
  sections: string[]
}

export type PerformanceSongInput = { songId: number; role: string } | { title: string; role: string }
export type PerformanceMemberInput = { memberId: number } | { name: string }

export type PerformanceInput = {
  categoryId: number | null
  section: string | null
  theaterType: string | null
  name: string | null
  stageType: string | null
  performedAt: string | null
  endDate: string | null
  location: string | null
  channel: string | null
  note: string | null
  setlistId: number | null
  setlistLabel: string | null
  isPublished: boolean
  songs: PerformanceSongInput[]
  members: PerformanceMemberInput[]
}

export const adminPerformanceApi = {
  meta: () => adminRequest<PerformanceMeta>('/admin/performance/meta'),
  list: (params: { page?: number; limit?: number; category?: string; section?: string; q?: string } = {}) => {
    const query = new URLSearchParams()
    if (params.page) query.set('page', String(params.page))
    if (params.limit) query.set('limit', String(params.limit))
    if (params.category) query.set('category', params.category)
    if (params.section) query.set('section', params.section)
    if (params.q) query.set('q', params.q)
    return adminRequest<Paginated<AdminPerformance>>(`/admin/performance?${query}`)
  },
  get: (id: number) => adminRequest<AdminPerformance>(`/admin/performance/${id}`),
  create: (input: PerformanceInput) =>
    adminRequest<AdminPerformance>('/admin/performance', {
      method: 'POST',
      body: JSON.stringify(input),
    }),
  update: (id: number, input: PerformanceInput) =>
    adminRequest<AdminPerformance>(`/admin/performance/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(input),
    }),
  remove: (id: number) => adminRequest<void>(`/admin/performance/${id}`, { method: 'DELETE' }),
}

// ---- Event ----
export type AdminEventCategory = {
  id: number
  key: string | null
  label: string
  description: string | null
  sortOrder: number
  isActive: boolean
  scope?: string
  _count?: { events: number }
}

export type AdminEventPerformance = {
  id: number
  name: string | null
  stageType: string | null
  performedAt: string | null
  section: string | null
  category: AdminRekapCategory
  setlist: AdminSetlist | null
}

export type AdminEvent = {
  id: number
  categoryId: number
  category: AdminEventCategory
  title: string
  imageUrl: string | null
  startsAt: string | null
  endsAt: string | null
  location: string | null
  isPublished: boolean
  createdAt: string
  performanceId: number | null
  performance: AdminEventPerformance | null
}

export type EventMeta = {
  categories: AdminEventCategory[]
  performances: { id: number; label: string; note: string | null }[]
}

export type EventInput = {
  categoryId: number | null
  title: string
  imageUrl: string | null
  startsAt: string | null
  endsAt: string | null
  location: string | null
  isPublished: boolean
  performanceId: number | null
}

export const adminEventApi = {
  meta: () => adminRequest<EventMeta>('/admin/event/meta'),
  list: (params: { page?: number; limit?: number; category?: string; q?: string } = {}) => {
    const query = new URLSearchParams()
    if (params.page) query.set('page', String(params.page))
    if (params.limit) query.set('limit', String(params.limit))
    if (params.category) query.set('category', params.category)
    if (params.q) query.set('q', params.q)
    return adminRequest<Paginated<AdminEvent>>(`/admin/event?${query}`)
  },
  get: (id: number) => adminRequest<AdminEvent>(`/admin/event/${id}`),
  create: (input: EventInput) =>
    adminRequest<AdminEvent>('/admin/event', { method: 'POST', body: JSON.stringify(input) }),
  update: (id: number, input: EventInput) =>
    adminRequest<AdminEvent>(`/admin/event/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(input),
    }),
  remove: (id: number) => adminRequest<void>(`/admin/event/${id}`, { method: 'DELETE' }),
}

// ---- Master kategori event ----
export type EventCategoryInput = {
  label: string
  key?: string | null
  description?: string | null
  isActive?: boolean
}

export const adminEventCategoryApi = {
  list: () => adminRequest<{ items: AdminEventCategory[] }>('/admin/event-category'),
  create: (input: EventCategoryInput) =>
    adminRequest<AdminEventCategory>('/admin/event-category', {
      method: 'POST',
      body: JSON.stringify(input),
    }),
  update: (id: number, input: Partial<EventCategoryInput> & { sortOrder?: number }) =>
    adminRequest<AdminEventCategory>(`/admin/event-category/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(input),
    }),
  remove: (id: number) => adminRequest<void>(`/admin/event-category/${id}`, { method: 'DELETE' }),
}
