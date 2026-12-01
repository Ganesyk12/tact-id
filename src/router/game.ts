import type { RouteRecordRaw } from 'vue-router'

// Definisi game interaktif Trisha Corner.
// URL publik: /game/<slug>. URL lama /views/game/<slug> tetap diarahkan
// (redirect) supaya tautan yang pernah dibagikan tidak mati.
const games = [
  {
    slug: 'sapiterbang',
    name: 'game-sapiterbang',
    title: 'Sapi Terbang',
    component: () => import('../views/game/SapiterbangGame.vue'),
  },
  {
    slug: 'balon',
    name: 'game-balon',
    title: 'Trisha Beli Balon',
    component: () => import('../views/game/BalonGame.vue'),
  },
  {
    slug: 'trishasorter',
    name: 'game-trishasorter',
    title: 'Trisha Sorter',
    component: () => import('../views/game/TrishasorterGame.vue'),
  },
  {
    slug: 'lukisan',
    name: 'game-lukisan',
    title: 'Lukisan Trisha',
    component: () => import('../views/game/LukisanGame.vue'),
  },
  {
    slug: 'monopoli',
    name: 'game-monopoli',
    title: 'Monopoli Gen 12',
    component: () => import('../views/game/MonopoliGame.vue'),
  },
]

export const gameRoutes: RouteRecordRaw[] = games.map((game) => ({
  path: `/game/${game.slug}`,
  name: game.name,
  component: game.component,
  meta: { title: game.title },
}))

export const legacyGameRoutes: RouteRecordRaw[] = games.map((game) => ({
  path: `/views/game/${game.slug}`,
  redirect: { name: game.name },
}))
