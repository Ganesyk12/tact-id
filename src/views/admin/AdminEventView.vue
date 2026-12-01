<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import {
  adminEventApi,
  adminEventCategoryApi,
  type AdminEvent,
  type AdminEventCategory,
  type EventInput,
} from '@/lib/adminAuth'
import { formatDateOnly, formatDateTimeWIB, toWibDateTimeInput, wibInputToIso } from '@/lib/datetime'

const items = ref<AdminEvent[]>([])
const meta = ref({ total: 0, page: 1, totalPages: 1 })
const categories = ref<AdminEventCategory[]>([])
const performances = ref<{ id: number; label: string }[]>([])
const category = ref('')
const q = ref('')
const loading = ref(false)
const saving = ref(false)
const error = ref<string | null>(null)
const notice = ref<string | null>(null)

// Form event (inline)
const editingId = ref<number | null>(null)
const showForm = ref(false)
const form = ref({
  categoryId: '' as string | number,
  title: '',
  imageUrl: '',
  startsAt: '',
  endsAt: '',
  location: '',
  isPublished: true,
  performanceId: '' as string | number,
})

// Master kategori
const showCatForm = ref(false)
const catEditingId = ref<number | null>(null)
const catForm = ref({ label: '', description: '' })
const catSaving = ref(false)

async function load(page = 1) {
  loading.value = true
  error.value = null
  try {
    const res = await adminEventApi.list({ page, limit: 20, category: category.value, q: q.value })
    items.value = res.items
    meta.value = { total: res.meta.total, page: res.meta.page, totalPages: res.meta.totalPages }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat event'
  } finally {
    loading.value = false
  }
}

async function loadMeta() {
  try {
    const m = await adminEventApi.meta()
    categories.value = m.categories
    performances.value = m.performances
  } catch {
    /* abaikan */
  }
}

async function loadCategories() {
  try {
    const res = await adminEventCategoryApi.list()
    categories.value = res.items
  } catch {
    /* abaikan */
  }
}

function resetForm() {
  editingId.value = null
  form.value = {
    categoryId: categories.value[0]?.id ?? '',
    title: '',
    imageUrl: '',
    startsAt: '',
    endsAt: '',
    location: '',
    isPublished: true,
    performanceId: '',
  }
  showForm.value = false
}

function startCreate() {
  resetForm()
  showForm.value = true
  error.value = null
  notice.value = null
}

function startEdit(item: AdminEvent) {
  editingId.value = item.id
  form.value = {
    categoryId: item.categoryId,
    title: item.title,
    imageUrl: item.imageUrl ?? '',
    startsAt: toWibDateTimeInput(item.startsAt),
    endsAt: toWibDateTimeInput(item.endsAt),
    location: item.location ?? '',
    isPublished: item.isPublished,
    performanceId: item.performanceId ?? '',
  }
  showForm.value = true
  error.value = null
  notice.value = null
}

async function save() {
  error.value = null
  notice.value = null
  if (!form.value.categoryId) {
    error.value = 'Kategori event wajib dipilih.'
    return
  }
  if (form.value.title.trim().length < 3) {
    error.value = 'Judul event minimal 3 karakter.'
    return
  }

  saving.value = true
  const input: EventInput = {
    categoryId: Number(form.value.categoryId),
    title: form.value.title.trim(),
    imageUrl: form.value.imageUrl.trim() || null,
    // Input datetime-local dibaca sebagai waktu WIB → konversi ke UTC.
    startsAt: wibInputToIso(form.value.startsAt),
    endsAt: wibInputToIso(form.value.endsAt),
    location: form.value.location.trim() || null,
    isPublished: form.value.isPublished,
    performanceId: form.value.performanceId === '' ? null : Number(form.value.performanceId),
  }

  try {
    if (editingId.value) {
      await adminEventApi.update(editingId.value, input)
      notice.value = 'Event diperbarui.'
    } else {
      await adminEventApi.create(input)
      notice.value = 'Event ditambahkan.'
    }
    resetForm()
    await load(meta.value.page)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal menyimpan event'
  } finally {
    saving.value = false
  }
}

async function remove(item: AdminEvent) {
  if (!window.confirm(`Hapus event "${item.title}"?`)) return
  try {
    await adminEventApi.remove(item.id)
    if (editingId.value === item.id) resetForm()
    await load(meta.value.page)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal menghapus'
  }
}

// ---- Master kategori ----
function startCatCreate() {
  catEditingId.value = null
  catForm.value = { label: '', description: '' }
  showCatForm.value = true
}

function startCatEdit(cat: AdminEventCategory) {
  catEditingId.value = cat.id
  catForm.value = { label: cat.label, description: cat.description ?? '' }
  showCatForm.value = true
}

function cancelCatForm() {
  catEditingId.value = null
  catForm.value = { label: '', description: '' }
  showCatForm.value = false
}

async function saveCategory() {
  error.value = null
  notice.value = null
  if (catForm.value.label.trim().length < 2) {
    error.value = 'Nama kategori minimal 2 karakter.'
    return
  }
  catSaving.value = true
  try {
    const payload = {
      label: catForm.value.label.trim(),
      description: catForm.value.description.trim() || null,
    }
    if (catEditingId.value) {
      await adminEventCategoryApi.update(catEditingId.value, payload)
      notice.value = 'Kategori diperbarui.'
    } else {
      await adminEventCategoryApi.create(payload)
      notice.value = 'Kategori ditambahkan.'
    }
    cancelCatForm()
    await loadCategories()
    await loadMeta()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal menyimpan kategori'
  } finally {
    catSaving.value = false
  }
}

async function removeCategory(cat: AdminEventCategory) {
  const used = cat._count?.events ?? 0
  if (used > 0) {
    error.value = `Kategori "${cat.label}" masih dipakai ${used} event.`
    return
  }
  if (!window.confirm(`Hapus kategori "${cat.label}"?`)) return
  try {
    await adminEventCategoryApi.remove(cat.id)
    await loadCategories()
    await loadMeta()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal menghapus kategori'
  }
}

function fmt(value: string | null): string {
  return formatDateOnly(value)
}

function fmtTime(value: string | null): string {
  return formatDateTimeWIB(value)
}

watch(category, () => load(1))
onMounted(async () => {
  await loadMeta()
  await load(1)
})
</script>

<template>
  <div class="row">
    <div class="col-12">
      <div class="mb-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div>
          <h4 class="mb-1">Event</h4>
          <p class="text-muted mb-0">Kelola agenda MNG, 2-shot, video call, dan event lainnya.</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-outline-secondary" @click="showCatForm = !showCatForm">
            <i class="ti ti-folder me-1"></i>Kategori Event
          </button>
          <button class="btn btn-primary" @click="startCreate">
            <i class="ti ti-plus me-1"></i>Tambah Event
          </button>
        </div>
      </div>
    </div>

    <div v-if="error" class="col-12">
      <div class="alert alert-danger">{{ error }}</div>
    </div>
    <div v-if="notice" class="col-12">
      <div class="alert alert-success">{{ notice }}</div>
    </div>

    <!-- Master kategori event -->
    <div v-if="showCatForm" class="col-12">
      <div class="card mb-3">
        <div class="card-header d-flex align-items-center justify-content-between">
          <h5 class="mb-0">Master Kategori Event</h5>
          <button type="button" class="btn btn-sm btn-outline-secondary" @click="cancelCatForm">
            Tutup
          </button>
        </div>
        <div class="card-body">
          <form class="row g-2 align-items-end mb-3" @submit.prevent="saveCategory">
            <div class="col-md-4">
              <label class="form-label">Nama kategori *</label>
              <input v-model="catForm.label" type="text" class="form-control" placeholder="mis. Konser" />
            </div>
            <div class="col-md-6">
              <label class="form-label">Keterangan</label>
              <input
                v-model="catForm.description"
                type="text"
                class="form-control"
                placeholder="opsional"
              />
            </div>
            <div class="col-md-2 d-flex gap-2">
              <button type="submit" class="btn btn-primary flex-fill" :disabled="catSaving">
                {{ catSaving ? '…' : catEditingId ? 'Update' : 'Tambah' }}
              </button>
              <button
                v-if="catEditingId"
                type="button"
                class="btn btn-outline-secondary"
                @click="cancelCatForm"
              >
                Batal
              </button>
            </div>
          </form>

          <div class="table-responsive">
            <table class="table table-sm mb-0">
              <thead>
                <tr>
                  <th>Kategori</th>
                  <th>Key</th>
                  <th>Jumlah Event</th>
                  <th class="text-end">Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="!categories.length">
                  <td colspan="4" class="text-center text-muted py-3">Belum ada kategori.</td>
                </tr>
                <tr v-for="cat in categories" :key="cat.id">
                  <td>
                    <strong>{{ cat.label }}</strong>
                    <span v-if="cat.description" class="d-block text-muted small">
                      {{ cat.description }}
                    </span>
                  </td>
                  <td class="text-muted small">{{ cat.key ?? '—' }}</td>
                  <td>
                    <span class="badge bg-light-primary">{{ cat._count?.events ?? 0 }}</span>
                  </td>
                  <td class="text-end">
                    <button
                      class="btn btn-sm btn-icon btn-outline-primary me-1"
                      title="Edit"
                      @click="startCatEdit(cat)"
                    >
                      <i class="ti ti-pencil"></i>
                    </button>
                    <button
                      class="btn btn-sm btn-icon btn-outline-danger"
                      title="Hapus"
                      @click="removeCategory(cat)"
                    >
                      <i class="ti ti-trash"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Form event -->
    <div v-if="showForm" class="col-12">
      <div class="card mb-3">
        <div class="card-header d-flex align-items-center justify-content-between">
          <h5 class="mb-0">{{ editingId ? 'Edit Event' : 'Tambah Event' }}</h5>
          <button type="button" class="btn btn-sm btn-outline-secondary" @click="resetForm">
            Tutup
          </button>
        </div>
        <div class="card-body">
          <form @submit.prevent="save">
            <div class="row">
              <div class="col-md-4 mb-3">
                <label class="form-label">Kategori *</label>
                <select v-model="form.categoryId" class="form-select" required>
                  <option value="">Pilih kategori…</option>
                  <option v-for="c in categories" :key="c.id" :value="c.id">
                    {{ c.label }}
                  </option>
                </select>
              </div>
              <div class="col-md-8 mb-3">
                <label class="form-label">Judul *</label>
                <input v-model="form.title" type="text" class="form-control" required />
              </div>
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Mulai (WIB)</label>
                <input v-model="form.startsAt" type="datetime-local" class="form-control" />
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">Selesai (WIB)</label>
                <input v-model="form.endsAt" type="datetime-local" class="form-control" />
              </div>
            </div>
            <small class="text-muted d-block mb-3">
              Jam di form memakai waktu Indonesia Barat (UTC+7); di database disimpan sebagai UTC.
            </small>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Lokasi</label>
                <input v-model="form.location" type="text" class="form-control" />
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">URL gambar</label>
                <input
                  v-model="form.imageUrl"
                  type="text"
                  class="form-control"
                  placeholder="/images/…"
                />
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label">Tautkan ke Performance (rekap)</label>
              <select v-model="form.performanceId" class="form-select">
                <option value="">— tidak ditautkan —</option>
                <option v-for="p in performances" :key="p.id" :value="p.id">{{ p.label }}</option>
              </select>
              <small class="text-muted">
                Menghubungkan event dengan baris rekap supaya data sinkron di dashboard.
              </small>
            </div>

            <div class="form-check form-switch mb-3">
              <input
                id="event-published"
                v-model="form.isPublished"
                class="form-check-input"
                type="checkbox"
              />
              <label class="form-check-label" for="event-published">Tampilkan di situs</label>
            </div>

            <div class="d-flex gap-2">
              <button type="submit" class="btn btn-primary" :disabled="saving">
                {{ saving ? 'Menyimpan…' : 'Simpan' }}
              </button>
              <button type="button" class="btn btn-outline-secondary" @click="resetForm">Batal</button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div class="col-12">
      <div class="card">
        <div class="card-header d-flex flex-wrap align-items-center gap-2">
          <select v-model="category" class="form-select form-select-sm" style="max-width: 200px">
            <option value="">Semua kategori</option>
            <option v-for="c in categories" :key="c.id" :value="String(c.id)">{{ c.label }}</option>
          </select>
          <form class="ms-auto" @submit.prevent="load(1)">
            <input v-model="q" type="search" class="form-control" placeholder="Cari judul…" />
          </form>
        </div>

        <div class="table-responsive">
          <table class="table table-hover mb-0">
            <thead>
              <tr>
                <th>Kategori</th>
                <th>Judul</th>
                <th>Waktu</th>
                <th class="d-none d-lg-table-cell">Terhubung ke</th>
                <th>Status</th>
                <th class="text-end">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="loading">
                <td colspan="6" class="text-center text-muted py-4">Memuat…</td>
              </tr>
              <tr v-else-if="!items.length">
                <td colspan="6" class="text-center text-muted py-4">Belum ada event.</td>
              </tr>
              <tr v-for="item in items" :key="item.id">
                <td>
                  <span class="badge bg-light-primary">{{ item.category?.label ?? '—' }}</span>
                </td>
                <td>
                  <strong>{{ item.title }}</strong>
                  <span v-if="item.location" class="d-block text-muted small">{{ item.location }}</span>
                </td>
                <td class="text-muted small text-nowrap">
                  {{ fmtTime(item.startsAt) }}
                  <span v-if="item.endsAt" class="d-block">s.d. {{ fmtTime(item.endsAt) }}</span>
                </td>
                <td class="d-none d-lg-table-cell small">
                  <span v-if="item.performance" class="badge bg-light-info">
                    #{{ item.performance.id }} · {{ item.performance.category.label }}
                  </span>
                  <span v-else class="text-muted">—</span>
                </td>
                <td>
                  <span
                    class="badge"
                    :class="item.isPublished ? 'bg-light-success' : 'bg-light-warning'"
                  >
                    {{ item.isPublished ? 'Tayang' : 'Draf' }}
                  </span>
                </td>
                <td class="text-end event-actions">
                  <button
                    class="btn btn-sm btn-icon btn-outline-primary me-1"
                    title="Edit"
                    @click="startEdit(item)"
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
.event-actions {
  white-space: nowrap;
}
.event-actions :deep(.btn-icon) {
  width: 30px;
  height: 30px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
