import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base is '/wrapped/' on GitHub Pages, '/' everywhere else (Vercel, local).
export default defineConfig({
  plugins: [react()],
  base: process.env.PAGES ? '/wrapped/' : '/',
})
