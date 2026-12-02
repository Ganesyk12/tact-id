/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL publik situs, mis. https://tact.id. Dipakai untuk konten share. */
  readonly VITE_PUBLIC_URL?: string
  /** Alias tanpa prefix VITE_ (di-map lewat vite.config.ts), bisa diisi dari Cloudflare. */
  readonly PUBLIC_URL?: string
}
