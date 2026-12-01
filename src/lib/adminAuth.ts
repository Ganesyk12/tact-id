import { API_BASE } from './api'

const TOKEN_KEY = 'tact.adminToken'

export function getAdminToken(): string {
  return localStorage.getItem(TOKEN_KEY) ?? ''
}

export function isAdminAuthed(): boolean {
  return getAdminToken().length > 0
}

export function setAdminToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearAdminToken() {
  localStorage.removeItem(TOKEN_KEY)
}

async function adminRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getAdminToken()
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      ...(init.body ? { 'content-type': 'application/json' } : {}),
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...(init.headers ?? {}),
    },
  })
  if (!res.ok) {
    let message = `API ${res.status}`
    try {
      const data = (await res.json()) as { error?: { message?: string } }
      if (data?.error?.message) message = data.error.message
    } catch {
      /* ignore */
    }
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

// ---- Endpoint ----
/** Validasi token dengan memanggil endpoint terproteksi. */
export async function verifyAdminToken(token: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/admin/stats`, {
    headers: { authorization: `Bearer ${token}` },
  })
  return res.ok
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
    adminRequest<NewsTag>('/admin/news/tags', {
      method: 'POST',
      body: JSON.stringify({ label }),
    }),
}
