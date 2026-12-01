import { ref } from 'vue'

// State sidebar admin dibagi antar komponen (header ↔ sidebar).
const collapsed = ref(false)
const mobileOpen = ref(false)

export function useAdminSidebar() {
  function toggle() {
    if (window.innerWidth < 1024) mobileOpen.value = !mobileOpen.value
    else collapsed.value = !collapsed.value
  }

  function close() {
    mobileOpen.value = false
  }

  return { collapsed, mobileOpen, toggle, close }
}
