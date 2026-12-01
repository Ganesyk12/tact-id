import type { RouteRecordRaw } from 'vue-router'
import AdminLayout from '../views/admin/AdminLayout.vue'

// Rute dashboard admin. Semua di bawah prefix /admin-dash.
//   /admin-dash              → login
//   /admin-dash/dashboard    → ringkasan
//   /admin-dash/wall         → moderasi dinding pesan
//   /admin-dash/banned-words → kelola kata terlarang
export const adminRoutes: RouteRecordRaw[] = [
  {
    path: '/admin-dash',
    component: AdminLayout,
    meta: { admin: true },
    children: [
      {
        path: '',
        name: 'admin-login',
        component: () => import('../views/admin/AdminLoginView.vue'),
        meta: { title: 'Admin Login' },
      },
      {
        path: 'dashboard',
        name: 'admin-dashboard',
        component: () => import('../views/admin/AdminDashboardView.vue'),
        meta: { title: 'Admin Dashboard', requiresAdmin: true },
      },
      {
        path: 'wall',
        name: 'admin-wall',
        component: () => import('../views/admin/AdminWallView.vue'),
        meta: { title: 'Admin Dinding Pesan', requiresAdmin: true },
      },
      {
        path: 'banned-words',
        name: 'admin-banned-words',
        component: () => import('../views/admin/AdminBannedWordsView.vue'),
        meta: { title: 'Admin Kata Terlarang', requiresAdmin: true },
      },
      {
        path: 'news',
        name: 'admin-news',
        component: () => import('../views/admin/AdminNewsView.vue'),
        meta: { title: 'Admin Berita', requiresAdmin: true },
      },
      {
        path: 'news/new',
        name: 'admin-news-new',
        component: () => import('../views/admin/AdminNewsEditView.vue'),
        meta: { title: 'Tulis Berita', requiresAdmin: true },
      },
      {
        path: 'news/:id',
        name: 'admin-news-edit',
        component: () => import('../views/admin/AdminNewsEditView.vue'),
        meta: { title: 'Edit Berita', requiresAdmin: true },
      },
      {
        path: 'news/:id/detail',
        name: 'admin-news-detail',
        component: () => import('../views/admin/AdminNewsDetailView.vue'),
        meta: { title: 'Detail Berita', requiresAdmin: true },
      },
    ],
  },
]

export default adminRoutes
