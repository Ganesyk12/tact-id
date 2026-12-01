<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminSidebar } from '@/composables/useAdminSidebar'
import { changePassword, clearAdminSession, getAdminUser } from '@/lib/adminAuth'

const { toggle } = useAdminSidebar()
const router = useRouter()

const open = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)
const user = ref(getAdminUser())

// Form ubah password
const showPasswordForm = ref(false)
const currentPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const pwLoading = ref(false)
const pwError = ref<string | null>(null)
const pwSuccess = ref<string | null>(null)

function onDocumentClick(e: MouseEvent) {
  if (!open.value) return
  if (dropdownRef.value && !dropdownRef.value.contains(e.target as Node)) open.value = false
}

function logout() {
  open.value = false
  clearAdminSession()
  router.push({ name: 'admin-login' })
}

function togglePasswordForm() {
  showPasswordForm.value = !showPasswordForm.value
  pwError.value = null
  pwSuccess.value = null
  if (!showPasswordForm.value) {
    currentPassword.value = ''
    newPassword.value = ''
    confirmPassword.value = ''
  }
}

async function submitPassword() {
  pwError.value = null
  pwSuccess.value = null

  if (!currentPassword.value) {
    pwError.value = 'Password lama wajib diisi.'
    return
  }
  if (newPassword.value.length < 8) {
    pwError.value = 'Password baru minimal 8 karakter.'
    return
  }
  if (newPassword.value !== confirmPassword.value) {
    pwError.value = 'Konfirmasi password tidak cocok.'
    return
  }

  pwLoading.value = true
  try {
    await changePassword(currentPassword.value, newPassword.value)
    pwSuccess.value = 'Password berhasil diperbarui.'
    currentPassword.value = ''
    newPassword.value = ''
    confirmPassword.value = ''
  } catch (err) {
    pwError.value = err instanceof Error ? err.message : 'Gagal memperbarui password.'
  } finally {
    pwLoading.value = false
  }
}

onMounted(() => document.addEventListener('click', onDocumentClick))
onUnmounted(() => document.removeEventListener('click', onDocumentClick))
</script>

<template>
  <header class="pc-header">
    <div class="header-wrapper">
      <div class="me-auto pc-mob-drp">
        <ul class="list-unstyled">
          <li class="pc-h-item pc-sidebar-collapse">
            <button type="button" class="pc-head-link ms-0" aria-label="Buka menu" @click="toggle">
              <i class="ti ti-menu-2"></i>
            </button>
          </li>
        </ul>
      </div>
      <div class="ms-auto">
        <ul class="list-unstyled">
          <li ref="dropdownRef" class="pc-h-item admin-user">
            <button
              type="button"
              class="pc-head-link"
              aria-label="Akun"
              :aria-expanded="open"
              @click="open = !open"
            >
              <i class="ti ti-power"></i>
            </button>
            <div v-show="open" class="admin-menu">
              <div v-if="user" class="admin-menu__user">
                <span class="admin-menu__email">{{ user.email }}</span>
                <span class="admin-menu__role">{{ user.role }}</span>
              </div>
              <button type="button" class="admin-menu__item" @click="togglePasswordForm">
                <i class="ti ti-lock"></i>
                <span>Ubah Password</span>
              </button>
              <button type="button" class="admin-menu__item" @click="logout">
                <i class="ti ti-logout"></i>
                <span>Keluar</span>
              </button>

              <!-- Form ubah password -->
              <form v-if="showPasswordForm" class="admin-pw" @submit.prevent="submitPassword">
                <label class="admin-pw__label" for="pw-current">Password lama</label>
                <input
                  id="pw-current"
                  v-model="currentPassword"
                  type="password"
                  class="form-control form-control-sm"
                  autocomplete="current-password"
                  placeholder="Password lama"
                />

                <label class="admin-pw__label" for="pw-new">Password baru</label>
                <input
                  id="pw-new"
                  v-model="newPassword"
                  type="password"
                  class="form-control form-control-sm"
                  autocomplete="new-password"
                  placeholder="Minimal 8 karakter"
                />

                <label class="admin-pw__label" for="pw-confirm">Ulangi password baru</label>
                <input
                  id="pw-confirm"
                  v-model="confirmPassword"
                  type="password"
                  class="form-control form-control-sm"
                  autocomplete="new-password"
                  placeholder="Ulangi password baru"
                />

                <p v-if="pwError" class="admin-pw__msg admin-pw__msg--error">{{ pwError }}</p>
                <p v-if="pwSuccess" class="admin-pw__msg admin-pw__msg--ok">{{ pwSuccess }}</p>

                <div class="d-flex gap-2 mt-1">
                  <button type="submit" class="btn btn-sm btn-primary flex-fill" :disabled="pwLoading">
                    {{ pwLoading ? 'Menyimpan…' : 'Simpan' }}
                  </button>
                  <button type="button" class="btn btn-sm btn-light" @click="togglePasswordForm">
                    Batal
                  </button>
                </div>
              </form>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </header>
</template>

<style scoped>
.pc-header .pc-head-link {
  border: 0;
  background: none;
  cursor: pointer;
}

/* Menu akun dibuat sendiri agar tidak bentrok dengan aturan dropdown Berry
   yang mengubah posisi di mobile. */
.admin-user {
  position: relative;
}

.admin-menu {
  position: absolute;
  top: 100%;
  right: 0;
  z-index: 1080;
  min-width: 160px;
  padding: 6px;
  background: #fff;
  border: 1px solid var(--bs-border-color, #e9ecef);
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(20, 38, 90, 0.16);
}

.admin-menu__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 9px 12px;
  border: 0;
  border-radius: 8px;
  background: none;
  color: var(--bs-body-color, #29343d);
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.18s ease;
}

.admin-menu__item:hover {
  background: var(--bs-light, #f8f9fa);
}

/* Form ubah password di dalam dropdown akun */
.admin-pw {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 6px;
  padding: 12px;
  border-top: 1px solid var(--bs-border-color, #e9ecef);
  min-width: 260px;
}

.admin-pw__label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--bs-secondary-color, #6c757d);
  margin-top: 4px;
}

.admin-pw__msg {
  margin: 6px 0 0;
  font-size: 12px;
  line-height: 1.4;
}

.admin-pw__msg--error {
  color: var(--bs-danger, #d63939);
}

.admin-pw__msg--ok {
  color: var(--bs-success, #2f8f5b);
}

/* Info akun yang sedang login */
.admin-menu__user {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 12px 10px;
  margin-bottom: 4px;
  border-bottom: 1px solid var(--bs-border-color, #e9ecef);
}

.admin-menu__email {
  font-size: 13px;
  font-weight: 600;
  color: var(--bs-body-color, #29343d);
  word-break: break-all;
}

.admin-menu__role {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--bs-secondary-color, #6c757d);
}
</style>
