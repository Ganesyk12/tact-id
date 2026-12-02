<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useAdminSidebar } from '@/composables/useAdminSidebar'
const { collapsed, mobileOpen, close } = useAdminSidebar()

interface SidebarItem {
  to: string
  label: string
  icon: string
  target?: string
}

interface SidebarGroup {
  label: string
  icon: string
  items: SidebarItem[]
}

const groups: SidebarGroup[] = [
  {
    label: 'Dashboard',
    icon: 'ti ti-layout-dashboard',
    items: [
      { to: '/admin-dash/dashboard', label: 'Ringkasan', icon: 'ti ti-dashboard' },
    ],
  },
  {
    label: 'Moderasi',
    icon: 'ti ti-shield',
    items: [
      { to: '/admin-dash/wall', label: 'Dinding Pesan', icon: 'ti ti-message-2' },
      { to: '/admin-dash/banned-words', label: 'Kata Terlarang', icon: 'ti ti-ban' },
    ],
  },
  {
    label: 'Konten',
    icon: 'ti ti-file-text',
    items: [
      { to: '/admin-dash/news', label: 'Berita', icon: 'ti ti-news' },
      { to: '/admin-dash/performance', label: 'Performance', icon: 'ti ti-music' },
      { to: '/admin-dash/event', label: 'Event', icon: 'ti ti-calendar-event' },
    ],
  },
  {
    label: 'Situs',
    icon: 'ti ti-world',
    items: [
      {
        to: '/',
        target: '_blank',
        label: 'Lihat Situs',
        icon: 'ti ti-external-link',
      },
    ],
  },
]
</script>

<template>
  <nav
    class="pc-sidebar"
    :class="{ 'pc-sidebar-hide': collapsed, 'mob-sidebar-active': mobileOpen }"
  >
    <div class="navbar-wrapper">
      <div class="m-header">
        <RouterLink to="/admin-dash/dashboard" class="b-brand text-primary" @click="close">
          TACT<span class="text-danger">.</span>admin
        </RouterLink>
      </div>
      <div class="navbar-content">
        <ul class="pc-navbar">
          <template v-for="group in groups" :key="group.label">
            <li class="pc-item pc-caption">
              <label>{{ group.label }}</label>
              <i :class="group.icon"></i>
            </li>
            <li v-for="item in group.items" :key="item.to" class="pc-item">
              <a v-if="item.target === '_blank'" :href="item.to"
                :target="item.target" rel="noopener noreferrer" class="pc-link"
                @click="close"
              >
                <span class="pc-micon"><i :class="item.icon"></i></span>
                <span class="pc-mtext">{{ item.label }}</span>
              </a>
              <RouterLink v-else :to="item.to" class="pc-link" @click="close" >
                <span class="pc-micon"><i :class="item.icon"></i></span>
                <span class="pc-mtext">{{ item.label }}</span>
              </RouterLink>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.pc-sidebar .b-brand {
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: none;
}
</style>
