<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  adminPerformanceApi,
  type PerformanceInput,
  type PerformanceMeta,
} from '@/lib/adminAuth'

const route = useRoute()
const router = useRouter()

const editId = computed(() => {
  const id = Number(route.params.id)
  return Number.isInteger(id) && id > 0 ? id : null
})
const isEdit = computed(() => editId.value !== null)

const meta = ref<PerformanceMeta | null>(null)
const loading = ref(false)
const saving = ref(false)
const error = ref<string | null>(null)

const form = ref({
  categoryId: '' as string | number,
  section: '',
  name: '',
  stageType: '',
  performedAt: '',
  endDate: '',
  location: '',
  channel: '',
  note: '',
  setlistId: '' as string | number,
  setlistLabel: '',
  sortOrder: 0,
  isPublished: true,
  songIds: [] as number[],
  memberIds: [] as number[],
})

function toDateInput(value: string | null): string {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  return d.toISOString().slice(0, 10)
}

async function loadMeta() {
  try {
    meta.value = await adminPerformanceApi.meta()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat data referensi'
  }
}

async function loadItem() {
  if (!editId.value) return
  loading.value = true
  try {
    const item = await adminPerformanceApi.get(editId.value)
    form.value = {
      categoryId: item.categoryId,
      section: item.section ?? '',
      name: item.name ?? '',
      stageType: item.stageType ?? '',
      performedAt: toDateInput(item.performedAt),
      endDate: toDateInput(item.endDate),
      location: item.location ?? '',
      channel: item.channel ?? '',
      note: item.note ?? '',
      setlistId: item.setlistId ?? '',
      setlistLabel: item.setlistLabel ?? '',
      sortOrder: item.sortOrder,
      isPublished: item.isPublished,
      songIds: item.songs.map((s) => s.song.id),
      memberIds: item.members.map((m) => m.member.id),
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat performance'
  } finally {
    loading.value = false
  }
}

function toggle(list: number[], id: number): number[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
}

async function save() {
  error.value = null
  if (!form.value.categoryId) {
    error.value = 'Kategori wajib dipilih.'
    return
  }
  if (!form.value.name.trim() && !form.value.stageType.trim() && !form.value.setlistId) {
    error.value = 'Isi minimal salah satu: nama acara, stage type, atau setlist.'
    return
  }

  saving.value = true
  const input: PerformanceInput = {
    categoryId: Number(form.value.categoryId),
    section: form.value.section || null,
    name: form.value.name.trim() || null,
    stageType: form.value.stageType.trim() || null,
    performedAt: form.value.performedAt || null,
    endDate: form.value.endDate || null,
    location: form.value.location.trim() || null,
    channel: form.value.channel.trim() || null,
    note: form.value.note.trim() || null,
    setlistId: form.value.setlistId === '' ? null : Number(form.value.setlistId),
    setlistLabel: form.value.setlistLabel.trim() || null,
    sortOrder: Number(form.value.sortOrder) || 0,
    isPublished: form.value.isPublished,
    songs: form.value.songIds.map((songId) => ({ songId, role: 'main' })),
    members: form.value.memberIds.map((memberId) => ({ memberId })),
  }

  try {
    if (editId.value) await adminPerformanceApi.update(editId.value, input)
    else await adminPerformanceApi.create(input)
    router.push({ name: 'admin-performance' })
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal menyimpan'
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  await loadMeta()
  await loadItem()
})
</script>

<template>
  <div class="row">
    <div class="col-12">
      <div class="mb-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div>
          <h4 class="mb-1">{{ isEdit ? 'Edit Performance' : 'Tambah Performance' }}</h4>
          <p class="text-muted mb-0">Satu baris rekap pertunjukan Trisha.</p>
        </div>
        <button class="btn btn-outline-dark" @click="router.push({ name: 'admin-performance' })">
          Kembali
        </button>
      </div>
    </div>

    <div v-if="error" class="col-12">
      <div class="alert alert-danger">{{ error }}</div>
    </div>

    <div class="col-lg-8">
      <div class="card">
        <div class="card-body">
          <div v-if="loading" class="text-muted">Memuat…</div>
          <form v-else @submit.prevent="save">
            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Kategori *</label>
                <select v-model="form.categoryId" class="form-select" required>
                  <option value="">Pilih kategori…</option>
                  <option v-for="c in meta?.categories ?? []" :key="c.id" :value="c.id">
                    {{ c.label }}
                  </option>
                </select>
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">Section</label>
                <select v-model="form.section" class="form-select">
                  <option value="">—</option>
                  <option v-for="s in meta?.sections ?? []" :key="s" :value="s">{{ s }}</option>
                </select>
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label">Nama acara</label>
              <input
                v-model="form.name"
                type="text"
                class="form-control"
                placeholder="mis. SUDDEN VERSUS #3"
              />
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Stage type</label>
                <input
                  v-model="form.stageType"
                  type="text"
                  class="form-control"
                  placeholder="mis. Shonichi"
                />
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">Setlist</label>
                <select v-model="form.setlistId" class="form-select">
                  <option value="">—</option>
                  <option v-for="s in meta?.setlists ?? []" :key="s.id" :value="s.id">
                    {{ s.title }}
                  </option>
                </select>
              </div>
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Tanggal tampil</label>
                <input v-model="form.performedAt" type="date" class="form-control" />
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">Tanggal selesai</label>
                <input v-model="form.endDate" type="date" class="form-control" />
              </div>
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Lokasi</label>
                <input v-model="form.location" type="text" class="form-control" />
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">Kanal</label>
                <input
                  v-model="form.channel"
                  type="text"
                  class="form-control"
                  placeholder="mis. IDN Live, Gen FM"
                />
              </div>
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Label setlist (teks dari PDF)</label>
                <input v-model="form.setlistLabel" type="text" class="form-control" />
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">Urutan</label>
                <input v-model.number="form.sortOrder" type="number" class="form-control" />
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label">Catatan</label>
              <textarea v-model="form.note" class="form-control" rows="2"></textarea>
            </div>

            <div class="mb-3">
              <label class="form-label">Lagu</label>
              <div class="pick-list">
                <button
                  v-for="s in meta?.songs ?? []"
                  :key="s.id"
                  type="button"
                  class="pick-list__item"
                  :class="{ active: form.songIds.includes(s.id) }"
                  @click="form.songIds = toggle(form.songIds, s.id)"
                >
                  {{ s.title }}
                </button>
              </div>
              <small class="text-muted">Klik untuk memilih / membatalkan lagu.</small>
            </div>

            <div class="mb-3">
              <label class="form-label">Member</label>
              <div class="pick-list">
                <button
                  v-for="m in meta?.members ?? []"
                  :key="m.id"
                  type="button"
                  class="pick-list__item"
                  :class="{ active: form.memberIds.includes(m.id) }"
                  @click="form.memberIds = toggle(form.memberIds, m.id)"
                >
                  {{ m.name }}
                </button>
              </div>
            </div>

            <div class="d-flex gap-2">
              <button type="submit" class="btn btn-primary" :disabled="saving">
                {{ saving ? 'Menyimpan…' : 'Simpan' }}
              </button>
              <button
                type="button"
                class="btn btn-outline-secondary"
                @click="router.push({ name: 'admin-performance' })"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div class="col-lg-4">
      <div class="card">
        <div class="card-header"><h5 class="mb-0">Publikasi</h5></div>
        <div class="card-body">
          <div class="form-check form-switch mb-3">
            <input
              id="perf-published"
              v-model="form.isPublished"
              class="form-check-input"
              type="checkbox"
            />
            <label class="form-check-label" for="perf-published">Tampilkan di situs</label>
          </div>
          <p class="text-muted small mb-0">
            Performance yang tidak dipublikasikan tetap tersimpan di dashboard, tapi tidak muncul
            di halaman Rekap maupun Schedule.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pick-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  max-height: 190px;
  overflow-y: auto;
  padding: 8px;
  border: 1px solid var(--bs-border-color, #e9ecef);
  border-radius: 10px;
  background: var(--bs-light, #f8f9fa);
}

.pick-list__item {
  padding: 4px 10px;
  border: 1px solid var(--bs-border-color, #e9ecef);
  border-radius: 999px;
  background: #fff;
  font-size: 12px;
  color: var(--bs-body-color, #29343d);
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    border-color 0.18s ease,
    color 0.18s ease;
}

.pick-list__item:hover {
  border-color: var(--bs-primary, #1677ff);
}

.pick-list__item.active {
  background: var(--bs-primary, #1677ff);
  border-color: var(--bs-primary, #1677ff);
  color: #fff;
}
</style>
