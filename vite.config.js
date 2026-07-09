import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // Absolute Import-Pfade: "@/..." zeigt immer auf den src-Ordner.
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    // Das Frontend ist im Browser unter http://localhost:3000 erreichbar.
    port: 3000,
    // Leitet alle "/api"-Anfragen im Dev-Modus an das Backend weiter,
    // damit Frontend (Vite) und Backend (Express) zusammenspielen.
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
})
