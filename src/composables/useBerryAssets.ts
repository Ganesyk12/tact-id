import { onMounted, onUnmounted } from 'vue'

// Aset CSS template Berry (ada di public/berry-admin/dist/assets).
const BERRY_CSS = [
  'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap',
  '/berry-admin/dist/assets/fonts/tabler-icons.min.css',
  '/berry-admin/dist/assets/fonts/feather.css',
  '/berry-admin/dist/assets/fonts/fontawesome.css',
  '/berry-admin/dist/assets/fonts/material.css',
  '/berry-admin/dist/assets/css/style.css',
  '/berry-admin/dist/assets/css/style-preset.css',
]

/**
 * Muat CSS Berry hanya selama komponen admin terpasang, lalu lepas lagi
 * supaya tema situs utama tidak terpengaruh.
 */
export function useBerryAssets() {
  const links: HTMLLinkElement[] = []

  onMounted(() => {
    for (const href of BERRY_CSS) {
      if (document.querySelector(`link[data-berry][href="${href}"]`)) continue
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = href
      link.dataset.berry = '1'
      document.head.appendChild(link)
      links.push(link)
    }
    document.body.classList.add('berry-admin-active')
  })

  onUnmounted(() => {
    for (const link of links) link.remove()
    document.body.classList.remove('berry-admin-active')
  })
}
