<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { adminLogin } from '@/lib/adminAuth'

const router = useRouter()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref<string | null>(null)

async function submit() {
  error.value = null
  if (!email.value.trim()) {
    error.value = 'Email wajib diisi.'
    return
  }
  if (!password.value) {
    error.value = 'Password wajib diisi.'
    return
  }

  loading.value = true
  try {
    await adminLogin(email.value.trim(), password.value)
    password.value = ''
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

            <h5 class="my-4 d-flex justify-content-center">Masuk dengan akun admin</h5>

            <div class="form-floating mb-3">
              <input
                id="admin-email"
                v-model="email"
                type="email"
                class="form-control"
                placeholder="Email"
                autocomplete="username"
                required
              />
              <label for="admin-email">Email</label>
            </div>

            <div class="form-floating mb-3">
              <input
                id="admin-password"
                v-model="password"
                type="password"
                class="form-control"
                placeholder="Password"
                autocomplete="current-password"
                required
              />
              <label for="admin-password">Password</label>
            </div>

            <div class="d-grid mt-4">
              <button type="submit" class="btn btn-secondary" :disabled="loading">
                {{ loading ? 'Memeriksa…' : 'Sign In' }}
              </button>
            </div>

            <hr />
            <div class="d-flex justify-content-center">
              <RouterLink to="/" class="text-muted">Kembali ke homepage</RouterLink>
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
