<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { adminApi, type BannedWord } from '@/lib/adminAuth'

const items = ref<BannedWord[]>([])
const word = ref('')
const loading = ref(true)
const error = ref<string | null>(null)

async function load() {
  loading.value = true
  error.value = null
  try {
    const res = await adminApi.bannedWords()
    items.value = res.items
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat data'
  } finally {
    loading.value = false
  }
}

async function add() {
  const value = word.value.trim()
  if (!value) return
  error.value = null
  try {
    await adminApi.addBannedWord(value)
    word.value = ''
    await load()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal menambah kata'
  }
}

async function remove(item: BannedWord) {
  if (!window.confirm(`Hapus kata "${item.word}"?`)) return
  try {
    await adminApi.deleteBannedWord(item.id)
    await load()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal menghapus'
  }
}

onMounted(load)
</script>

<template>
  <div class="row">
    <div class="col-12">
      <div class="mb-4">
        <h4 class="mb-1">Kata Terlarang</h4>
        <p class="text-muted mb-0">Kata di daftar ini otomatis ditolak saat moderasi dinding.</p>
      </div>
    </div>

    <div v-if="error" class="col-12">
      <div class="alert alert-danger">{{ error }}</div>
    </div>

    <div class="col-md-4">
      <div class="card">
        <div class="card-header"><h5 class="mb-0">Tambah kata</h5></div>
        <div class="card-body">
          <form class="input-group" @submit.prevent="add">
            <input
              v-model="word"
              type="text"
              class="form-control"
              placeholder="mis. kata kasar"
              maxlength="40"
            />
            <button class="btn btn-primary" type="submit">Tambah</button>
          </form>
        </div>
      </div>
    </div>

    <div class="col-md-8">
      <div class="card">
        <div class="card-header d-flex justify-content-between">
          <h5 class="mb-0">Daftar ({{ items.length }})</h5>
          <span class="text-muted small">{{ loading ? 'Memuat…' : '' }}</span>
        </div>
        <div class="card-body">
          <div v-if="!items.length && !loading" class="text-muted">Belum ada kata terlarang.</div>
          <div class="d-flex flex-wrap gap-2">
            <span v-for="item in items" :key="item.id" class="badge bg-light-secondary">
              {{ item.word }}
              <button
                type="button"
                class="btn-close ms-2"
                style="font-size: 9px"
                aria-label="Hapus"
                @click="remove(item)"
              />
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
