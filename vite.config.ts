import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // La scène Three.js est chargée à la demande dans un chunk séparé.
    chunkSizeWarningLimit: 1100,
  },
})
