import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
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
