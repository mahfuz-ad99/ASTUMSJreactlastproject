import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// just the normal vite config, didnt change anything
export default defineConfig({
  plugins: [react()],
})
