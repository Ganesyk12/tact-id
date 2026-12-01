import { apiGet } from './api'
import { assetUrl } from './asset'
import {
  articles as staticArticles,
  getArticle as staticGetArticle,
  relatedArticles as staticRelatedArticles,
  type NewsArticle,
} from '@/data/news'

const MONTHS = [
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

export function formatNewsDate(value: string | null): string {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

type ApiTag = { slug: string; label: string; color: string | null } | null

type ApiNewsItem = {
  id: number
  slug: string
  title: string
  excerpt: string | null
  coverUrl: string | null
  publishedAt: string
  displayNumber: number | null
  tag: ApiTag
  paragraphs?: { body: string }[]
}

const FALLBACK_IMAGE = '/images/trishanews1.jpg'

function normalize(item: ApiNewsItem): NewsArticle {
  return {
    slug: item.slug,
    n: item.displayNumber ?? 0,
    title: item.title,
    date: formatNewsDate(item.publishedAt),
    tag: item.tag?.label ?? 'Berita',
    image: item.coverUrl ? assetUrl(item.coverUrl) : FALLBACK_IMAGE,
    excerpt: item.excerpt ?? '',
    body: (item.paragraphs ?? []).map((p) => p.body),
  }
}

export type NewsListMeta = { total: number; page: number; limit: number; totalPages: number }

export type NewsListResult = { items: NewsArticle[]; meta: NewsListMeta }

function staticListMeta(total: number, page: number, limit: number): NewsListMeta {
  return { total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) }
}

/** Daftar berita dari API; jika gagal, fallback ke data statis. */
export async function fetchNewsList(
  params: { page?: number; limit?: number; tag?: string; q?: string } = {},
): Promise<NewsListResult> {
  const page = params.page ?? 1
  const limit = params.limit ?? 9
  const query = new URLSearchParams({ page: String(page), limit: String(limit) })
  if (params.tag) query.set('tag', params.tag)
  if (params.q) query.set('q', params.q)

  try {
    const data = await apiGet<{ items: ApiNewsItem[]; meta: NewsListMeta }>(`/news?${query}`)
    return { items: data.items.map(normalize), meta: data.meta }
  } catch {
    let list = staticArticles
    if (params.q) {
      const q = params.q.toLowerCase()
      list = list.filter(
        (a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q),
      )
    }
    if (params.tag) list = list.filter((a) => a.tag.toLowerCase() === params.tag!.toLowerCase())
    const total = list.length
    const start = (page - 1) * limit
    return { items: list.slice(start, start + limit), meta: staticListMeta(total, page, limit) }
  }
}

export type NewsDetailResult = { article: NewsArticle; related: NewsArticle[] } | null

/** Detail berita + berita terkait; fallback ke data statis. */
export async function fetchNewsDetail(slug: string): Promise<NewsDetailResult> {
  try {
    const data = await apiGet<ApiNewsItem & { related?: ApiNewsItem[] }>(
      `/news/${encodeURIComponent(slug)}`,
    )
    return {
      article: normalize(data),
      related: (data.related ?? []).map(normalize),
    }
  } catch {
    const article = staticGetArticle(slug)
    if (!article) return null
    return { article, related: staticRelatedArticles(slug, 6) }
  }
}
