/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The site is served from /demo-storefront/ on GitHub Pages.
export default defineConfig({
  base: '/demo-storefront/',
  plugins: [react()],
  test: { environment: 'jsdom' },
})
