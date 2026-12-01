import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import basicSsl from '@vitejs/plugin-basic-ssl'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'

// HTTPS hanya dipakai saat tes di HP via IP LAN (mis. `bun run dev:https`).
// Web Share API (share gambar ke Instagram/Threads/X) butuh secure context.
const useHttps = process.env.VITE_HTTPS === '1'

// https://vite.dev/config/
export default defineConfig({
  plugins: [...(useHttps ? [basicSsl()] : []), vue(), vueJsx(), vueDevTools()],
  // Bind ke semua interface supaya bisa dibuka dari HP di jaringan yang sama
  // (mis. http://192.168.1.10:5173).
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    proxy: {
      // API dev: teruskan /api ke server Express (be-vue).
      // Origin dihapus agar tidak memicu pemeriksaan CORS di backend
      // (request dari browser sudah same-origin lewat proxy ini).
      '/api': {
        target: process.env.VITE_API_PROXY || 'http://localhost:4000',
        changeOrigin: true,
        configure(proxy) {
          proxy.on('proxyReq', (proxyReq) => {
            proxyReq.removeHeader('origin')
            proxyReq.removeHeader('referer')
          })
        },
      },
    },
  },
  preview: {
    host: true,
    port: 4173,
    strictPort: true,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
