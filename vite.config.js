import { copyFileSync, mkdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Gives each policy a real file, so its URL works on any static host without rewrite rules.
const policyPages = {
  name: 'policy-pages',
  apply: 'build',
  closeBundle() {
    for (const page of ['disclaimer', 'privacy', 'terms', 'refunds']) {
      mkdirSync(`dist/${page}`, { recursive: true })
      copyFileSync('dist/index.html', `dist/${page}/index.html`)
    }
  },
}

export default defineConfig({ plugins: [react(), policyPages] })
