import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    license: { fileName: 'THIRD_PARTY_LICENSES.md' }
  },
  server: {
    port: 3000,
    strictPort: true
  },
  test: {
    environment: 'jsdom',
    restoreMocks: true,
    unstubEnvs: true
  }
})
