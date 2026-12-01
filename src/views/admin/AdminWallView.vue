<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { adminApi, type WallMessage } from '@/lib/adminAuth'

const STATUSES = ['approved', 'pending', 'rejected'] as const
type Status = (typeof STATUSES)[number]

const status = ref<Status>('approved')
const items = ref<WallMessage[]>([])
const meta = ref<{ total: number; page: number; totalPages: number }>({
  total: 0,
  page: 1,
  totalPages: 1,
})
const loading = ref(false)
const error = ref<string | null>(null)

async function load(page = 1) {
  loading.value = true
  error.value = null
  try {
    const res = await adminApi.wall(status.value, page, 20)
    items.value = res.items
    meta.value = { total: res.meta.total, page: res.meta.page, totalPages: res.meta.totalPages }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat pesan'
  } finally {
    loading.value = false
  }
}

async function setStatus(msg: WallMessage, next: Status) {
  try {
    await adminApi.updateWall(msg.id, next)
    await load(meta.value.page)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memperbarui'
  }
}

async function remove(msg: WallMessage) {
  if (!window.confirm('Hapus pesan ini?')) return
  try {
    await adminApi.deleteWall(msg.id)
    await load(meta.value.page)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal menghapus'
  }
}

function fmt(value: string): string {
  return new Date(value).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
}

function statusColor(s: string): string {
  return s === 'approved' ? 'success' : s === 'rejected' ? 'danger' : 'warning'
}

watch(status, () => load(1))
onMounted(() => load(1))
</script>

<template>
  <div class="row">
    <div class="col-12">
      <div class="mb-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div>
          <h4 class="mb-1">Dinding Pesan</h4>
          <p class="text-muted mb-0">Setujui, tolak, atau hapus pesan dari penggemar.</p>
        </div>
        <ul class="nav nav-pills">
          <li v-for="s in STATUSES" :key="s" class="nav-item">
            <button
              type="button"
              class="nav-link"
              :class="{ active: status === s }"
              @click="status = s"
            >
              {{ s }}
            </button>
          </li>
        </ul>
      </div>
    </div>

    <div v-if="error" class="col-12">
      <div class="alert alert-danger">{{ error }}</div>
    </div>

    <div class="col-12">
      <div class="card">
        <div class="card-header d-flex justify-content-between">
          <h5 class="mb-0">Daftar ({{ meta.total }})</h5>
          <span class="text-muted small">{{ loading ? 'Memuat…' : '' }}</span>
        </div>
        <div class="card-body p-0">
          <div v-if="!loading && !items.length" class="p-4 text-muted">
            Tidak ada pesan pada status ini.
          </div>
          <div class="table-responsive">
            <table v-if="items.length" class="table table-hover mb-0 wall-table">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Pesan</th>
                  <th class="d-none d-md-table-cell">Waktu</th>
                  <th>Status</th>
                  <th class="text-end">Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="msg in items" :key="msg.id">
                  <td class="fw-semibold wall-name">{{ msg.name }}</td>
                  <td class="wall-msg">{{ msg.message }}</td>
                  <td class="text-muted small wall-date">{{ fmt(msg.createdAt) }}</td>
                  <td class="wall-status">
                    <span class="badge" :class="`bg-light-${statusColor(msg.status)}`">
                      {{ msg.status }}
                    </span>
                  </td>
                  <td class="text-end wall-actions">
                    <button
                      v-if="msg.status !== 'approved'"
                      class="btn btn-sm btn-icon btn-success me-1"
                      title="Setujui"
                      aria-label="Setujui"
                      @click="setStatus(msg, 'approved')"
                    >
                      <i class="ti ti-check"></i>
                    </button>
                    <button
                      v-if="msg.status === 'pending'"
                      class="btn btn-sm btn-icon btn-warning me-1"
                      title="Tolak"
                      aria-label="Tolak"
                      @click="setStatus(msg, 'rejected')"
                    >
                      <i class="ti ti-x"></i>
                    </button>
                    <button
                      class="btn btn-sm btn-icon btn-outline-danger"
                      title="Hapus"
                      aria-label="Hapus"
                      @click="remove(msg)"
                    >
                      <i class="ti ti-trash"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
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

.wall-msg {
  min-width: 260px;
  word-break: break-word;
}

@media (max-width: 767.98px) {
  .wall-table thead {
    display: none;
  }

  .wall-table tbody tr {
    display: block;
    padding: 14px 16px;
    border-bottom: 1px solid var(--bs-border-color, #e9ecef);
  }

  .wall-table tbody tr:last-child {
    border-bottom: 0;
  }

  .wall-table tbody td {
    display: block;
    padding: 0;
    border: 0;
  }

  .wall-table td.wall-msg {
    min-width: 0;
    margin: 6px 0 10px;
  }

  .wall-table td.wall-name {
    font-size: 15px;
  }

  .wall-table td.wall-date {
    margin-bottom: 10px;
  }

  .wall-table td.wall-status,
  .wall-table td.wall-actions {
    display: inline-block;
    vertical-align: middle;
  }

  .wall-table td.wall-actions {
    float: right;
  }
}
</style>
