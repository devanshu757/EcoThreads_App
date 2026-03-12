import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/items': 'http://localhost:8080',
      '/order': 'http://localhost:8080',
      '/swap': 'http://localhost:8080',
      '/donation': 'http://localhost:8080',
      '/profile': 'http://localhost:8080',
    }
  }
})
