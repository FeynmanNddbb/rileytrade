import react from '@vitejs/plugin-react'
import { existsSync } from 'node:fs'
import { readdir } from 'node:fs/promises'
import { extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import process from 'node:process'
import { defineConfig } from 'vite'

const sliderImagesDirectory = fileURLToPath(new URL('./public/images/slider/', import.meta.url))
const supportedImageExtensions = new Set(['.avif', '.gif', '.jpeg', '.jpg', '.png', '.webp'])
const [repositoryOwner, repositoryName] = process.env.GITHUB_REPOSITORY?.split('/') ?? []
const hasCustomDomain = existsSync(fileURLToPath(new URL('./public/CNAME', import.meta.url)))
const base = process.env.GITHUB_ACTIONS === 'true'
  && repositoryName
  && repositoryName !== `${repositoryOwner}.github.io`
  && !hasCustomDomain
  ? `/${repositoryName}/`
  : '/'

async function listSliderImages() {
  const files = await readdir(sliderImagesDirectory, { withFileTypes: true })

  return files
    .filter((file) => file.isFile() && supportedImageExtensions.has(extname(file.name).toLowerCase()))
    .map((file) => file.name)
    .sort((first, second) => first.localeCompare(second, undefined, { numeric: true, sensitivity: 'base' }))
    .map((file) => `${base}images/slider/${encodeURIComponent(file)}`)
}

function sliderImagesManifest() {
  const serveManifest = async (_request, response, next) => {
    try {
      const images = await listSliderImages()
      response.setHeader('Content-Type', 'application/json; charset=utf-8')
      response.setHeader('Cache-Control', 'no-store')
      response.end(JSON.stringify(images))
    } catch (error) {
      next(error)
    }
  }

  return {
    name: 'riley-slider-images-manifest',
    configureServer(server) {
      server.middlewares.use(`${base}images.json`, serveManifest)
    },
    async generateBundle() {
      const images = await listSliderImages()
      this.emitFile({ type: 'asset', fileName: 'images.json', source: JSON.stringify(images) })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react(), sliderImagesManifest()],
})
