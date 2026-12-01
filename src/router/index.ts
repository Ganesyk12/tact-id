import { createRouter, createWebHistory } from 'vue-router'
import { isAdminAuthed } from '@/lib/adminAuth'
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

// Proteksi area admin: wajib punya token, dan login tidak dibuka lagi kalau sudah masuk.
router.beforeEach((to) => {
  if (to.meta.requiresAdmin && !isAdminAuthed()) {
    return { name: 'admin-login' }
  }
  if (to.name === 'admin-login' && isAdminAuthed()) {
    return { name: 'admin-dashboard' }
  }
  return true
})

// Judul dokumen dinamis per view: "TACT.id - <Halaman>"
router.afterEach((to) => {
  const meta = to.meta.title as unknown
  const page = typeof meta === 'function' ? (meta as (r: unknown) => string)(to) : meta
  document.title = typeof page === 'string' && page ? `${siteTitle} - ${page}` : siteTitle
})

export default router
