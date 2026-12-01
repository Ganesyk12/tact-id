<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { adminNewsApi, type NewsTag } from '@/lib/adminAuth'
import { assetUrl } from '@/lib/asset'

const route = useRoute()
const router = useRouter()

const editId = computed(() => {
  const id = Number(route.params.id)
  return Number.isInteger(id) && id > 0 ? id : null
})
const isEdit = computed(() => editId.value !== null)

const tags = ref<NewsTag[]>([])
const loading = ref(false)
const saving = ref(false)
const error = ref<string | null>(null)

const form = ref({
  title: '',
  slug: '',
  excerpt: '',
  coverUrl: '',
  tagLabel: '',
  status: 'draft',
  publishedAt: new Date().toISOString().slice(0, 10),
  displayNumber: '' as string | number,
  paragraphsText: '',
})

function toDateInput(value: string): string {
  return new Date(value).toISOString().slice(0, 10)
}

async function loadTags() {
  try {
    tags.value = (await adminNewsApi.tags()).items
  } catch {
    /* abaikan */
  }
}

async function loadPost() {
  if (!editId.value) return
  loading.value = true
  try {
    const post = await adminNewsApi.get(editId.value)
    form.value = {
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt ?? '',
      coverUrl: post.coverUrl ?? '',
      tagLabel: post.tag?.label ?? '',
      status: post.status,
      publishedAt: toDateInput(post.publishedAt),
      displayNumber: post.displayNumber ?? '',
      paragraphsText: post.paragraphs.map((p) => p.body).join('\n\n'),
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat berita'
  } finally {
    loading.value = false
  }
}

async function save() {
  error.value = null
  if (form.value.title.trim().length < 3) {
    error.value = 'Judul minimal 3 karakter.'
    return
  }
  saving.value = true
  const paragraphs = form.value.paragraphsText
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)

  const input = {
    title: form.value.title.trim(),
    slug: form.value.slug.trim() || undefined,
    excerpt: form.value.excerpt.trim(),
    coverUrl: form.value.coverUrl.trim(),
    tagLabel: form.value.tagLabel.trim(),
    status: form.value.status,
    publishedAt: form.value.publishedAt,
    displayNumber: form.value.displayNumber === '' ? null : Number(form.value.displayNumber),
    paragraphs,
  }

  try {
    if (editId.value) await adminNewsApi.update(editId.value, input)
    else await adminNewsApi.create(input)
    router.push({ name: 'admin-news' })
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal menyimpan'
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  await loadTags()
  await loadPost()
})
</script>

<template>
  <div class="row">
    <div class="col-12">
      <div class="mb-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div>
          <h4 class="mb-1">{{ isEdit ? 'Edit Berita' : 'Tulis Berita' }}</h4>
          <p class="text-muted mb-0">Isi detail artikel lalu simpan.</p>
        </div>
        <button class="btn btn-outline-dark" @click="router.push({ name: 'admin-news' })">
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
            <div class="mb-3">
              <label class="form-label">Judul</label>
              <input v-model="form.title" type="text" class="form-control" required />
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Slug (opsional)</label>
                <input
                  v-model="form.slug"
                  type="text"
                  class="form-control"
                  placeholder="otomatis dari judul"
                />
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">No. tampil (opsional)</label>
                <input v-model="form.displayNumber" type="number" class="form-control" />
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label">Ringkasan (excerpt)</label>
              <textarea v-model="form.excerpt" class="form-control" rows="2"></textarea>
            </div>

            <div class="mb-3">
              <label class="form-label">URL cover</label>
              <input
                v-model="form.coverUrl"
                type="text"
                class="form-control"
                placeholder="/images/…"
              />
            </div>

            <div class="mb-3">
              <label class="form-label">Isi berita</label>
              <textarea
                v-model="form.paragraphsText"
                class="form-control"
                rows="10"
                placeholder="Pisahkan tiap paragraf dengan baris kosong."
              ></textarea>
              <small class="text-muted">Pisahkan paragraf dengan satu baris kosong.</small>
            </div>

            <div class="d-flex gap-2">
              <button type="submit" class="btn btn-primary" :disabled="saving">
                {{ saving ? 'Menyimpan…' : 'Simpan' }}
              </button>
              <button
                type="button"
                class="btn btn-outline-secondary"
                @click="router.push({ name: 'admin-news' })"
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
          <div class="mb-3">
            <label class="form-label">Status</label>
            <select v-model="form.status" class="form-select">
              <option value="draft">Draf</option>
              <option value="published">Terbit</option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label">Tanggal</label>
            <input v-model="form.publishedAt" type="date" class="form-control" />
          </div>
          <div class="mb-3">
            <label class="form-label">Tag</label>
            <input
              v-model="form.tagLabel"
              list="news-tags"
              class="form-control"
              placeholder="mis. Berita"
            />
            <datalist id="news-tags">
              <option v-for="t in tags" :key="t.id" :value="t.label" />
            </datalist>
            <small class="text-muted">Tag baru akan dibuat otomatis.</small>
          </div>
          <div v-if="form.coverUrl">
            <label class="form-label">Preview cover</label>
            <img :src="assetUrl(form.coverUrl)" alt="cover" class="img-fluid rounded border" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
