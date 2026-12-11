import { existsSync, readdirSync, rmSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// public/ is copied into the build as-is. The client's image guide (README.md) and the
// .gitkeep files that keep empty photo folders on GitHub are for the repository only.
const REPO_ONLY = new Set(['README.md', '.gitkeep'])

function stripRepoOnlyFiles() {
  let imagesDir
  return {
    name: 'strip-repo-only-files',
    apply: 'build',
    configResolved(config) {
      imagesDir = resolve(config.root, config.build.outDir, 'images')
    },
    closeBundle() {
      if (!existsSync(imagesDir)) return
      for (const file of readdirSync(imagesDir, { recursive: true })) {
        if (REPO_ONLY.has(basename(file))) rmSync(join(imagesDir, file))
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), stripRepoOnlyFiles()],
  base: '/dr-ahmed-gala/',
})
