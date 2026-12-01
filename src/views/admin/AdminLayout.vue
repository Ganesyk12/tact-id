<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { useBerryAssets } from '@/composables/useBerryAssets'
import { isAdminAuthed } from '@/lib/adminAuth'
import AdminFooter from './components/AdminFooter.vue'
import AdminHeader from './components/AdminHeader.vue'
import AdminSidebar from './components/AdminSidebar.vue'

useBerryAssets()

const route = useRoute()
const isLogin = computed(() => route.name === 'admin-login')
// Bergantung pada route agar ikut re-evaluasi setelah login/logout.
const authed = computed(() => !isLogin.value && isAdminAuthed() && route.path !== '/admin-dash')
</script>

<template>
  <!-- Login: tampil penuh tanpa sidebar/header/footer -->
  <RouterView v-if="!authed" />

  <!-- Dashboard: layout Berry -->
  <template v-else>
    <AdminSidebar />
    <AdminHeader />

    <div class="pc-container">
      <div class="pc-content">
        <RouterView />
      </div>
    </div>

    <AdminFooter />
  </template>
</template>
