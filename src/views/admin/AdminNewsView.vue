<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { adminNewsApi, type AdminNewsPost } from '@/lib/adminAuth'
import { formatDateOnly } from '@/lib/datetime'

const router = useRouter()

const STATUSES = [
  { value: '', label: 'Semua' },
  { value: 'published', label: 'Terbit' },
  { value: 'draft', label: 'Draf' },
]

const items = ref<AdminNewsPost[]>([])
const meta = ref({ total: 0, page: 1, totalPages: 1 })
const status = ref('')
const q = ref('')
const loading = ref(false)
const error = ref<string | null>(null)

async function load(page = 1) {
  loading.value = true
  error.value = null
  try {
    const res = await adminNewsApi.list({ page, limit: 20, status: status.value, q: q.value })
    items.value = res.items
    meta.value = { total: res.meta.total, page: res.meta.page, totalPages: res.meta.totalPages }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat berita'
  } finally {
    loading.value = false
  }
}

async function remove(post: AdminNewsPost) {
  if (!window.confirm(`Hapus berita "${post.title}"?`)) return
  try {
    await adminNewsApi.remove(post.id)
    await load(meta.value.page)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal menghapus'
  }
}

function fmt(value: string): string {
  // Kolom `published_at` bertipe date (tanpa jam) → pakai UTC agar tidak bergeser.
  return formatDateOnly(value)
}

watch(status, () => load(1))
onMounted(() => load(1))
</script>

<template>
  <div class="row">
    <div class="col-12">
      <div class="mb-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div>
          <h4 class="mb-1">Berita</h4>
          <p class="text-muted mb-0">Kelola artikel berita fansite.</p>
        </div>
        <RouterLink to="/admin-dash/news/new" class="btn btn-primary">
          <i class="ti ti-plus me-1"></i>Tulis Berita
        </RouterLink>
      </div>
    </div>

    <div v-if="error" class="col-12">
      <div class="alert alert-danger">{{ error }}</div>
    </div>

    <div class="col-12">
      <div class="card">
        <div class="card-header d-flex flex-wrap align-items-center gap-2">
          <ul class="nav nav-pills">
            <li v-for="s in STATUSES" :key="s.value" class="nav-item">
              <button
                type="button"
                class="nav-link"
                :class="{ active: status === s.value }"
                @click="status = s.value"
              >
                {{ s.label }}
              </button>
            </li>
          </ul>
          <form class="ms-auto" @submit.prevent="load(1)">
            <input v-model="q" type="search" class="form-control" placeholder="Cari judul…" />
          </form>
        </div>

        <div class="table-responsive">
          <table class="table table-hover mb-0">
            <thead>
              <tr>
                <th>Judul</th>
                <th class="d-none d-md-table-cell">Tag</th>
                <th>Tanggal</th>
                <th>Status</th>
                <th class="text-end">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="loading">
                <td colspan="5" class="text-center text-muted py-4">Memuat…</td>
              </tr>
              <tr v-else-if="!items.length">
                <td colspan="5" class="text-center text-muted py-4">Belum ada berita.</td>
              </tr>
              <tr v-for="post in items" :key="post.id">
                <td>
                  <strong>{{ post.title }}</strong>
                  <span class="d-block text-muted small">{{ post.slug }}</span>
                </td>
                <td class="d-none d-md-table-cell">
                  <span v-if="post.tag" class="badge bg-light-primary">{{ post.tag.label }}</span>
                  <span v-else class="text-muted small">—</span>
                </td>
                <td class="text-muted small">{{ fmt(post.publishedAt) }}</td>
                <td>
                  <span
                    class="badge"
                    :class="post.status === 'published' ? 'bg-light-success' : 'bg-light-warning'"
                  >
                    {{ post.status === 'published' ? 'Terbit' : 'Draf' }}
                  </span>
                </td>
                <td class="text-end wall-actions">
                  <button
                    class="btn btn-sm btn-icon btn-outline-secondary me-1"
                    title="Detail"
                    @click="router.push({ name: 'admin-news-detail', params: { id: post.id } })"
                  >
                    <i class="ti ti-eye"></i>
                  </button>
                  <button
                    class="btn btn-sm btn-icon btn-outline-primary me-1"
                    title="Edit"
                    @click="router.push({ name: 'admin-news-edit', params: { id: post.id } })"
                  >
                    <i class="ti ti-pencil"></i>
                  </button>
                  <button
                    class="btn btn-sm btn-icon btn-outline-danger"
                    title="Hapus"
                    @click="remove(post)"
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
            >Halaman {{ meta.page }} / {{ meta.totalPages }}</span
          >
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wall-actions {
  white-space: nowrap;
}
.wall-actions :deep(.btn-icon) {
  width: 30px;
  height: 30px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
