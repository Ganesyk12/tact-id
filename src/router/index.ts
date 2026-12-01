import { createRouter, createWebHistory } from 'vue-router'
import defaultRoutes, { siteTitle } from './default'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...defaultRoutes],
  scrollBehavior(to, _from, savedPosition) {
    // kembali ke posisi sebelumnya (tombol back/forward)
    if (savedPosition) return savedPosition
    // kalau ada anchor (#news, #about, ...), geser dengan offset header
    if (to.hash) return { el: to.hash, top: 96, behavior: 'smooth' }
    // navigasi biasa: selalu mulai dari atas
    return { top: 0 }
  },
})

// Judul dokumen dinamis per view: "TACT.id - <Halaman>"
router.afterEach((to) => {
  const meta = to.meta.title as unknown
  const page = typeof meta === 'function' ? (meta as (r: unknown) => string)(to) : meta
  document.title = typeof page === 'string' && page ? `${siteTitle} - ${page}` : siteTitle
})

export default router
