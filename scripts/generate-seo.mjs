import { mkdir, writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'

const env = loadEnv('production', process.cwd(), 'VITE_')
const siteUrl = env.VITE_SITE_URL?.trim().replace(/\/+$/, '')
const output = new URL('../dist/', import.meta.url)

await mkdir(output, { recursive: true })

if (siteUrl && /^https?:\/\//i.test(siteUrl)) {
  const sitemapUrl = `${siteUrl}/sitemap.xml`
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`
  await writeFile(new URL('sitemap.xml', output), xml)
  await writeFile(new URL('robots.txt', output), `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`)
  console.info(`SEO files generated for ${siteUrl}`)
} else {
  await writeFile(new URL('robots.txt', output), 'User-agent: *\nAllow: /\n')
  console.info('robots.txt generated. Set VITE_SITE_URL to generate sitemap.xml for production.')
}
