<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { adminNewsApi, type AdminNewsPost } from '@/lib/adminAuth'
import { assetUrl } from '@/lib/asset'
import { formatNewsDate } from '@/lib/news'

const route = useRoute()
const router = useRouter()

const id = computed(() => Number(route.params.id))
const post = ref<AdminNewsPost | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

async function load() {
  loading.value = true
  error.value = null
  try {
    post.value = await adminNewsApi.get(id.value)
  } catch (err) {
    post.value = null
    error.value = err instanceof Error ? err.message : 'Gagal memuat berita'
  } finally {
    loading.value = false
  }
}

function remove() {
  const p = post.value
  if (!p || !window.confirm(`Hapus berita "${p.title}"?`)) return
  adminNewsApi
    .remove(p.id)
    .then(() => router.push({ name: 'admin-news' }))
    .catch((err) => (error.value = err instanceof Error ? err.message : 'Gagal menghapus'))
}

watch(id, load, { immediate: true })
</script>

<template>
  <div class="row">
    <div class="col-12">
      <div class="mb-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div>
          <h4 class="mb-1">Detail Berita</h4>
          <p class="text-muted mb-0">Pratinjau artikel seperti tampil di situs.</p>
        </div>
        <div class="d-flex flex-wrap gap-2">
          <button class="btn btn-outline-dark" @click="router.push({ name: 'admin-news' })">
            Kembali
          </button>
          <template v-if="post">
            <RouterLink
              class="btn btn-outline-primary"
              :to="{ name: 'admin-news-edit', params: { id: post.id } }"
            >
              <i class="ti ti-pencil me-1"></i>Edit
            </RouterLink>
            <a
              class="btn btn-outline-success"
              :href="`/news/${post.slug}`"
              target="_blank"
              rel="noopener"
            >
              <i class="ti ti-external-link me-1"></i>Lihat di situs
            </a>
            <button class="btn btn-outline-danger" @click="remove">
              <i class="ti ti-trash me-1"></i>Hapus
            </button>
          </template>
        </div>
      </div>
    </div>

    <div v-if="error" class="col-12">
      <div class="alert alert-danger">{{ error }}</div>
    </div>
    <div v-if="loading" class="col-12"><p class="text-muted">Memuat…</p></div>

    <template v-else-if="post">
      <div class="col-lg-8">
        <div class="card">
          <img v-if="post.coverUrl" :src="assetUrl(post.coverUrl)" alt="" class="cover" />
          <div class="card-body">
            <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
              <span v-if="post.tag" class="badge bg-light-primary">{{ post.tag.label }}</span>
              <span
                class="badge"
                :class="post.status === 'published' ? 'bg-light-success' : 'bg-light-warning'"
              >
                {{ post.status === 'published' ? 'Terbit' : 'Draf' }}
              </span>
            </div>
            <h3>{{ post.title }}</h3>
            <p class="text-muted small mb-3">
              /news/{{ post.slug }} · {{ formatNewsDate(post.publishedAt) }}
            </p>
            <p v-if="post.excerpt" class="lead fs-6">{{ post.excerpt }}</p>
            <hr />
            <p v-for="para in post.paragraphs" :key="para.id">{{ para.body }}</p>
            <p v-if="!post.paragraphs.length" class="text-muted">Belum ada isi.</p>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="card">
          <div class="card-header"><h5 class="mb-0">Info</h5></div>
          <ul class="list-group list-group-flush">
            <li class="list-group-item d-flex justify-content-between">
              <span class="text-muted">Status</span><span>{{ post.status }}</span>
            </li>
            <li class="list-group-item d-flex justify-content-between">
              <span class="text-muted">Tanggal</span
              ><span>{{ formatNewsDate(post.publishedAt) }}</span>
            </li>
            <li class="list-group-item d-flex justify-content-between">
              <span class="text-muted">Tag</span><span>{{ post.tag?.label ?? '—' }}</span>
            </li>
            <li class="list-group-item d-flex justify-content-between">
              <span class="text-muted">No. tampil</span><span>{{ post.displayNumber ?? '—' }}</span>
            </li>
            <li class="list-group-item d-flex justify-content-between">
              <span class="text-muted">Views</span><span>{{ post.views }}</span>
            </li>
            <li class="list-group-item d-flex justify-content-between">
              <span class="text-muted">Paragraf</span><span>{{ post.paragraphs.length }}</span>
            </li>
          </ul>
        </div>
      </div>
    </template>

    <div v-else class="col-12"><p class="text-muted">Berita tidak ditemukan.</p></div>
  </div>
</template>

<style scoped>
.cover {
  width: 100%;
  max-height: 420px;
  object-fit: contain;
  background: var(--bs-light, #f8f9fa);
  border-radius: 0.375rem 0.375rem 0 0;
}
</style>
