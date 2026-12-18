import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// `--mode development` (npm run build:dev) emits an unminified bundle with sourcemaps.
export default defineConfig(({ mode }) => {
  const isDevelopment = mode === 'development'

  return {
    plugins: [react()],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    build: {
      minify: !isDevelopment,
      cssMinify: !isDevelopment,
      sourcemap: isDevelopment,
      outDir: isDevelopment ? 'dist-dev' : 'dist',
    },
  }
})
