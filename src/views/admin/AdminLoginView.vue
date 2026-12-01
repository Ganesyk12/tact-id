<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { setAdminToken, verifyAdminToken } from '@/lib/adminAuth'

const router = useRouter()

const email = ref('')
const token = ref('')
const loading = ref(false)
const error = ref<string | null>(null)

async function submit() {
  error.value = null
  if (!token.value.trim()) {
    error.value = 'Admin token wajib diisi.'
    return
  }
  loading.value = true
  try {
    const ok = await verifyAdminToken(token.value.trim())
    if (!ok) {
      error.value = 'Token admin tidak valid.'
      return
    }
    setAdminToken(token.value.trim())
    router.push({ name: 'admin-dashboard' })
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal terhubung ke server.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth-main">
    <div class="auth-wrapper v3">
      <div class="auth-form">
        <form class="card my-5" @submit.prevent="submit">
          <div class="card-body">
            <RouterLink to="/" class="d-flex justify-content-center text-decoration-none">
              <span class="admin-brand">TACT<span class="text-danger">.</span>admin</span>
            </RouterLink>

            <div class="row">
              <div class="d-flex justify-content-center">
                <div class="auth-header">
                  <h2 class="text-secondary mt-5"><b>Masuk Dashboard</b></h2>
                  <p class="f-16 mt-2">Panel moderasi TACT.id</p>
                </div>
              </div>
            </div>

            <div v-if="error" class="alert alert-danger mt-3 mb-0" role="alert">
              {{ error }}
            </div>

            <h5 class="my-4 d-flex justify-content-center">Masuk dengan email &amp; token</h5>

            <div class="form-floating mb-3">
              <input
                id="admin-email"
                v-model="email"
                type="text"
                class="form-control"
                placeholder="Email"
                autocomplete="username"
              />
              <label for="admin-email">Email (opsional)</label>
            </div>

            <div class="form-floating mb-3">
              <input
                id="admin-token"
                v-model="token"
                type="password"
                class="form-control"
                placeholder="Admin token"
                autocomplete="current-password"
              />
              <label for="admin-token">Admin token</label>
            </div>

            <div class="d-flex mt-1 justify-content-between">
              <div class="form-check">
                <input id="customCheckc1" class="form-check-input input-primary" type="checkbox" />
                <label class="form-check-label text-muted" for="customCheckc1">Ingat saya</label>
              </div>
            </div>

            <div class="d-grid mt-4">
              <button type="submit" class="btn btn-secondary" :disabled="loading">
                {{ loading ? 'Memeriksa…' : 'Sign In' }}
              </button>
            </div>

            <hr />
            <div class="d-flex justify-content-center">
              <RouterLink to="/" class="text-muted">← Kembali ke situs</RouterLink>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-brand {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--bs-primary, #1677ff);
}
</style>
