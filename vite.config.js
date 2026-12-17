import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Apple/',
  plugins: [react()],
  server: {
    hmr: false,
  },
})