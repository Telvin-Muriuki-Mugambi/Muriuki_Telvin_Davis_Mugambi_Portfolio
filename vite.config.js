import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { copyFile } from 'node:fs/promises'
import { defineConfig } from 'vite'

const { homepage } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
const productionBase = `${new URL(homepage).pathname.replace(/\/+$/, '')}/`

export default defineConfig(({ command }) => ({
  base: command === 'build' ? productionBase : '/',
  plugins: [
    react(),
    ...(command === 'build'
      ? [{
          name: 'github-pages-spa-fallback',
          async closeBundle() {
            await copyFile('dist/index.html', 'dist/404.html')
          },
        }]
      : []),
  ],
  test: {
    environment: 'jsdom',
  },
}))
