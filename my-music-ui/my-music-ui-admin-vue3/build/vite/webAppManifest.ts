import type { Plugin } from 'vite'

const manifestFile = 'manifest.webmanifest'

export function createWebAppManifestPlugin(env: Record<string, string>): Plugin {
  // The install manifest must launch the app origin, even when JS assets use a CDN base.
  const basePath = new URL(env.VITE_BASE_PATH || '/', 'https://app.invalid/').pathname
  const manifestPath = `${basePath.replace(/\/?$/, '/')}${manifestFile}`
  const title = env.VITE_APP_TITLE?.trim() || '管理系统'
  const manifest = JSON.stringify(
    {
      id: './',
      name: title,
      short_name: title,
      lang: 'zh-CN',
      start_url: './',
      scope: './',
      display: 'standalone',
      display_override: ['window-controls-overlay'],
      background_color: '#f8fafc',
      icons: [192, 512].map((size) => ({
        src: `./pwa/icon-${size}.png?v=4`,
        sizes: `${size}x${size}`,
        type: 'image/png',
        purpose: 'any'
      }))
    },
    null,
    2
  )

  return {
    name: 'web-app-manifest',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0] !== manifestPath) {
          next()
          return
        }
        res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8')
        res.end(manifest)
      })
    },
    transformIndexHtml() {
      return [{ tag: 'link', attrs: { rel: 'manifest', href: manifestPath }, injectTo: 'head' }]
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: manifestFile, source: manifest })
    }
  }
}
