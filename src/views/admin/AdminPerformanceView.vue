<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { adminPerformanceApi, type AdminPerformance } from '@/lib/adminAuth'
import { formatDateOnly } from '@/lib/datetime'

const router = useRouter()

const items = ref<AdminPerformance[]>([])
const meta = ref({ total: 0, page: 1, totalPages: 1 })
const categories = ref<{ key: string; label: string }[]>([])
const sections = ref<string[]>([])
const category = ref('')
const section = ref('')
const q = ref('')
const loading = ref(false)
const error = ref<string | null>(null)

const THEATER_LABELS: Record<string, string> = {
  theater: 'Theater',
  'theater-fx': 'Theater FX',
  'theater-temp': 'Theater Sementara',
}

function theaterLabel(type: string | null): string {
  return type ? (THEATER_LABELS[type] ?? type) : ''
}

async function load(page = 1) {
  loading.value = true
  error.value = null
  try {
    const res = await adminPerformanceApi.list({
      page,
      limit: 20,
      category: category.value,
      section: section.value,
      q: q.value,
    })
    items.value = res.items
    meta.value = { total: res.meta.total, page: res.meta.page, totalPages: res.meta.totalPages }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat performance'
  } finally {
    loading.value = false
  }
}

async function remove(item: AdminPerformance) {
  const label = item.name ?? item.stageType ?? item.setlist?.title ?? `#${item.id}`
  if (!window.confirm(`Hapus performance "${label}"?`)) return
  try {
    await adminPerformanceApi.remove(item.id)
    await load(meta.value.page)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal menghapus'
  }
}

function fmt(value: string | null): string {
  return formatDateOnly(value)
}

watch([category, section], () => load(1))
onMounted(async () => {
  try {
    const m = await adminPerformanceApi.meta()
    categories.value = m.categories
    sections.value = m.sections
  } catch {
    /* abaikan */
  }
  await load(1)
})
</script>

<template>
  <div class="row">
    <div class="col-12">
      <div class="mb-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div>
          <h4 class="mb-1">Performance</h4>
          <p class="text-muted mb-0">Kelola rekap pertunjukan Trisha (252 baris).</p>
        </div>
        <RouterLink to="/admin-dash/performance/new" class="btn btn-primary">
          <i class="ti ti-plus me-1"></i>Tambah Performance
        </RouterLink>
      </div>
    </div>

    <div v-if="error" class="col-12">
      <div class="alert alert-danger">{{ error }}</div>
    </div>

    <div class="col-12">
      <div class="card">
        <div class="card-header d-flex flex-wrap align-items-center gap-2">
          <select v-model="category" class="form-select form-select-sm" style="max-width: 180px">
            <option value="">Semua kategori</option>
            <option v-for="c in categories" :key="c.key" :value="c.key">{{ c.label }}</option>
          </select>
          <select v-model="section" class="form-select form-select-sm" style="max-width: 180px">
            <option value="">Semua section</option>
            <option v-for="s in sections" :key="s" :value="s">{{ s }}</option>
          </select>
          <form class="ms-auto" @submit.prevent="load(1)">
            <input v-model="q" type="search" class="form-control" placeholder="Cari nama/setlist…" />
          </form>
        </div>

        <div class="table-responsive">
          <table class="table table-hover mb-0">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Kategori</th>
                <th>Section</th>
                <th>Detail</th>
                <th class="d-none d-lg-table-cell">Setlist</th>
                <th class="d-none d-lg-table-cell">Lagu / Member</th>
                <th class="text-end">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="loading">
                <td colspan="7" class="text-center text-muted py-4">Memuat…</td>
              </tr>
              <tr v-else-if="!items.length">
                <td colspan="7" class="text-center text-muted py-4">Belum ada performance.</td>
              </tr>
              <tr v-for="item in items" :key="item.id">
                <td class="text-muted small text-nowrap">{{ fmt(item.performedAt) }}</td>
                <td>
                  <span class="badge bg-light-primary">{{ item.category.label }}</span>
                </td>
                <td class="text-muted small">
                  {{ item.section ?? '—' }}
                  <span v-if="item.theaterType" class="d-block">{{ theaterLabel(item.theaterType) }}</span>
                </td>
                <td>
                  <strong>{{ item.name ?? item.stageType ?? '—' }}</strong>
                  <span v-if="item.location || item.channel" class="d-block text-muted small">
                    {{ [item.location, item.channel].filter(Boolean).join(' · ') }}
                  </span>
                </td>
                <td class="d-none d-lg-table-cell text-muted small">
                  {{ item.setlist?.title ?? item.setlistLabel ?? '—' }}
                </td>
                <td class="d-none d-lg-table-cell small">
                  <span class="d-block text-muted">{{ item.songs.length }} lagu</span>
                  <span class="d-block text-muted">{{ item.members.length }} member</span>
                  <span
                    v-if="item._count.events || item._count.timelineEvents"
                    class="badge bg-light-info"
                  >
                    {{ item._count.events }} event · {{ item._count.timelineEvents }} timeline
                  </span>
                </td>
                <td class="text-end perf-actions">
                  <button
                    class="btn btn-sm btn-icon btn-outline-primary me-1"
                    title="Edit"
                    @click="router.push({ name: 'admin-performance-edit', params: { id: item.id } })"
                  >
                    <i class="ti ti-pencil"></i>
                  </button>
                  <button
                    class="btn btn-sm btn-icon btn-outline-danger"
                    title="Hapus"
                    @click="remove(item)"
                  >
                    <i class="ti ti-trash"></i>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div
          v-if="meta.totalPages > 1"
          class="card-footer d-flex flex-wrap align-items-center justify-content-center gap-2"
        >
          <button
            class="btn btn-sm btn-outline-secondary"
            :disabled="meta.page <= 1"
            @click="load(meta.page - 1)"
          >
            ‹ Sebelumnya
          </button>
          <button
            class="btn btn-sm btn-outline-secondary"
            :disabled="meta.page >= meta.totalPages"
            @click="load(meta.page + 1)"
          >
            Berikutnya ›
          </button>
          <span class="small text-muted w-100 text-center"
            >Halaman {{ meta.page }} / {{ meta.totalPages }} · {{ meta.total }} data</span
          >
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.perf-actions {
  white-space: nowrap;
}
.perf-actions :deep(.btn-icon) {
  width: 30px;
  height: 30px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
