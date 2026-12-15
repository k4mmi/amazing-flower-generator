import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    fs: {
      strict: false,
    },
    port: 4000,
  },
  base: '/amazing-flower-generator/', //github
  // base: '/', //directly in root
})
