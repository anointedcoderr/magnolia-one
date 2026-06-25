import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// MAGNOLIA ONE | Anointed Coder
export default defineConfig({
  plugins: [react()],
  server: { port: 5180, strictPort: true, open: false },
})
