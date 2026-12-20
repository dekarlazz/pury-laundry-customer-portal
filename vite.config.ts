import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Vite menjalankan server pengembangan dan membuat build produksi.
// Plugin Tailwind membaca class utility yang dipakai di komponen React.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
