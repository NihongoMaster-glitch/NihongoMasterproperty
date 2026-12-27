import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The site's security policy allows files from its own address only, so nothing is inlined.
  build: { assetsInlineLimit: 0 },
  server: { proxy: { '/api': 'http://localhost:3000' } },
})
