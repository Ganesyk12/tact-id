import type { RouteRecordRaw } from 'vue-router'
import { getArticle } from '@/data/news'
import { site } from '@/data/site'
import { adminRoutes } from './admin'
import { errorRoutes } from './error'
import { gameRoutes, legacyGameRoutes } from './game'

const defaultRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
    meta: { title: 'Home' },
  },
  {
    path: '/news',
    name: 'news',
    component: () => import('../views/NewsView.vue'),
    meta: { title: 'News' },
  },
  {
    path: '/news/:slug',
    name: 'news-detail',
    component: () => import('../views/NewsDetailView.vue'),
    meta: {
      title: (to: { params: Record<string, unknown> }) =>
        getArticle(String(to.params.slug))?.title ?? 'Berita',
    },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: { title: 'About Trisha' },
  },
  {
    path: '/corner',
    name: 'corner',
    component: () => import('../views/CornerView.vue'),
    meta: { title: 'Corner' },
  },
  {
    path: '/schedule',
    name: 'schedule',
    component: () => import('../views/ScheduleView.vue'),
    meta: { title: 'Schedule' },
  },
  ...gameRoutes,
  ...legacyGameRoutes,
  ...adminRoutes,
  ...errorRoutes,
]

export const siteTitle = site.domain

export default defaultRoutes
