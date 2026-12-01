<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminSidebar } from '@/composables/useAdminSidebar'
import { clearAdminToken } from '@/lib/adminAuth'

const { toggle } = useAdminSidebar()
const router = useRouter()

const open = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)

function onDocumentClick(e: MouseEvent) {
  if (!open.value) return
  if (dropdownRef.value && !dropdownRef.value.contains(e.target as Node)) open.value = false
}

function logout() {
  open.value = false
  clearAdminToken()
  router.push({ name: 'admin-login' })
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
              <button type="button" class="admin-menu__item" @click="logout">
                <i class="ti ti-logout"></i>
                <span>Keluar</span>
              </button>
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
</style>
