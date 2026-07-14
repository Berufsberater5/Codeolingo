import { fileURLToPath, URL } from 'node:url'

// defineConfig aus vitest/config, damit der test-Block typisiert ist und
// dieselbe Vite-Konfiguration (inkl. @-Alias) für die Tests genutzt wird.
import { defineConfig } from 'vitest/config'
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
  // Unit-Tests (Vitest). happy-dom stellt eine leichtgewichtige DOM-Umgebung
  // inkl. localStorage bereit, die die Utils zum Testen brauchen.
  test: {
    environment: 'happy-dom',
    include: ['src/**/*.test.js', 'backend/**/*.test.js'],
  },
  server: {
    // Das Frontend ist im Browser unter http://localhost:3000 erreichbar.
    port: 3000,
    // Leitet alle "/api"-Anfragen im Dev-Modus an das Backend weiter,
    // damit Frontend (Vite) und Backend (Express) zusammenspielen.
    proxy: {
      '/api': 'http://localhost:3001',
    },
    watch: {
      // Nicht zum Quellcode gehörende Ordner/Dateien vom Datei-Watcher
      // ausnehmen. Wichtig: In Documentation/ liegen Office-Dateien, die beim
      // Öffnen gesperrte Temp-Dateien (~$*, *.tmp, mso*.tmp) anlegen. Vite
      // würde beim Beobachten solcher gesperrter Dateien mit EBUSY abstürzen.
      ignored: ['**/Documentation/**', '**/~$*', '**/*.tmp'],
    },
  },
})
