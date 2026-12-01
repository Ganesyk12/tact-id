import type { RouteRecordRaw } from 'vue-router'
import { getArticle } from '@/data/news'
import { site } from '@/data/site'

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
    path: '/views/game/sapiterbang',
    name: 'game-sapiterbang',
    component: () => import('../views/game/SapiterbangGame.vue'),
    meta: { title: 'Sapi Terbang' },
  },
  {
    path: '/views/game/balon',
    name: 'game-balon',
    component: () => import('../views/game/BalonGame.vue'),
    meta: { title: 'Trisha Beli Balon' },
  },
  {
    path: '/views/game/trishasorter',
    name: 'game-trishasorter',
    component: () => import('../views/game/TrishasorterGame.vue'),
    meta: { title: 'Trisha Sorter' },
  },
  {
    path: '/views/game/lukisan',
    name: 'game-lukisan',
    component: () => import('../views/game/LukisanGame.vue'),
    meta: { title: 'Lukisan Trisha' },
  },
  {
    path: '/views/game/monopoli',
    name: 'game-monopoli',
    component: () => import('../views/game/MonopoliGame.vue'),
    meta: { title: 'Monopoli Gen 12' },
  },
]

export const siteTitle = site.domain

export default defaultRoutes
