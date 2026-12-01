<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { adminApi, type AdminStats } from '@/lib/adminAuth'

const stats = ref<AdminStats | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

const wallCards = [
  { key: 'pending', label: 'Pesan Pending', icon: 'ti ti-clock', color: 'warning' },
  { key: 'approved', label: 'Pesan Disetujui', icon: 'ti ti-circle-check', color: 'success' },
  { key: 'rejected', label: 'Pesan Ditolak', icon: 'ti ti-circle-x', color: 'danger' },
] as const

const actions = [
  {
    to: '/admin-dash/news/new',
    icon: 'ti ti-writing-sign',
    color: 'primary',
    title: 'Tulis Berita',
    desc: 'Buat artikel berita baru untuk fansite.',
  },
  {
    to: '/admin-dash/news',
    icon: 'ti ti-news',
    color: 'success',
    title: 'Kelola Berita',
    desc: 'Edit, hapus, dan atur status publikasi berita.',
  },
  {
    to: '/admin-dash/performance',
    icon: 'ti ti-music',
    color: 'info',
    title: 'Kelola Performance',
    desc: 'Rekap pertunjukan: setlist, lagu, dan member.',
  },
  {
    to: '/admin-dash/event',
    icon: 'ti ti-calendar-event',
    color: 'warning',
    title: 'Kelola Event',
    desc: 'Agenda MNG, 2-shot, video call, dan event lain.',
  },
  {
    to: '/admin-dash/wall',
    icon: 'ti ti-message-2',
    color: 'secondary',
    title: 'Moderasi Dinding Pesan',
    desc: 'Setujui, tolak, atau hapus pesan penggemar.',
  },
  {
    to: '/admin-dash/banned-words',
    icon: 'ti ti-ban',
    color: 'danger',
    title: 'Kelola Kata Terlarang',
    desc: 'Atur kata yang otomatis ditolak.',
  },
]

function wallValue(key: string): number {
  if (!stats.value) return 0
  return (stats.value.wall as Record<string, number>)[key] ?? 0
}

onMounted(async () => {
  try {
    stats.value = await adminApi.stats()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat statistik'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="row">
    <div class="col-12">
      <div class="mb-4">
        <h4 class="mb-1">Ringkasan</h4>
        <p class="text-muted mb-0">Statistik konten &amp; moderasi TACT.id.</p>
      </div>
    </div>

    <div v-if="error" class="col-12">
      <div class="alert alert-danger">{{ error }}</div>
    </div>

    <div v-if="loading" class="col-12"><p class="text-muted">Memuat…</p></div>

    <template v-else>
      <div v-for="c in wallCards" :key="c.key" class="col-md-4">
        <div class="card">
          <div class="card-body">
            <div class="d-flex align-items-center justify-content-between">
              <div>
                <p class="text-muted mb-1">{{ c.label }}</p>
                <h3 class="mb-0">{{ wallValue(c.key) }}</h3>
              </div>
              <div class="avtar avtar-s" :class="`bg-light-${c.color}`">
                <i :class="c.icon" class="f-20"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6">
        <RouterLink to="/admin-dash/news" class="card stat-link">
          <div class="card-body">
            <div class="d-flex align-items-center justify-content-between">
              <div>
                <p class="text-muted mb-1">Berita</p>
                <h3 class="mb-0">{{ stats?.news ?? 0 }}</h3>
              </div>
              <div class="avtar avtar-s bg-light-primary">
                <i class="ti ti-news f-20"></i>
              </div>
            </div>
          </div>
        </RouterLink>
      </div>
      <div class="col-md-6">
        <div class="card">
          <div class="card-body">
            <p class="text-muted mb-1">Foto Galeri</p>
            <h3 class="mb-0">{{ stats?.gallery ?? 0 }}</h3>
          </div>
        </div>
      </div>

      <div class="col-12">
        <div class="card">
          <div class="card-header">
            <h5 class="mb-0">Aksi Cepat</h5>
          </div>
          <div class="card-body">
            <div class="quick">
              <RouterLink v-for="a in actions" :key="a.to" :to="a.to" class="quick__item">
                <span class="avtar avtar-s" :class="`bg-light-${a.color}`">
                  <i :class="a.icon" class="f-18"></i>
                </span>
                <span class="quick__text">
                  <strong>{{ a.title }}</strong>
                  <small class="text-muted">{{ a.desc }}</small>
                </span>
                <i class="ti ti-chevron-right ms-auto text-muted"></i>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
/* Kartu statistik yang bisa diklik */
.stat-link {
  display: block;
  text-decoration: none;
  color: inherit;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.stat-link:hover {
  border-color: var(--bs-primary, #1677ff);
  box-shadow: 0 10px 24px rgba(20, 38, 90, 0.1);
  transform: translateY(-2px);
}

.quick {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
}

.quick__item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border: 1px solid var(--bs-border-color, #e9ecef);
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    transform 0.2s ease;
}

.quick__item:hover {
  border-color: var(--bs-primary, #1677ff);
  background: var(--bs-light, #f8f9fa);
  transform: translateY(-2px);
}

.quick__text {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
  min-width: 0;
}

.quick__text small {
  font-size: 12px;
}
</style>
