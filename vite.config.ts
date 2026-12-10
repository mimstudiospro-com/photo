import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  // Relative base: the same build serves at /photo/ on github.io
  // and at the root on the custom domain (photo.mimstudiospro.com).
  base: './',
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'node',
    include: ['src/test/**/*.test.ts'],
  },
})
