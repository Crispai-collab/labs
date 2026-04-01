import fs from 'node:fs'
import path from 'node:path'

const siteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').replace(/\/$/, '')

if (!siteUrl) {
  console.error('Missing SITE_URL or VITE_SITE_URL. Sitemap generation skipped.')
  process.exit(0)
}

const rootDir = process.cwd()
const publicDir = path.join(rootDir, 'public')

const routes = ['/', '/appointmentbooking', '/emailscrapper', '/outbound', '/businessintelligence']
const now = new Date().toISOString()

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((route) => {
    const location = route === '/' ? siteUrl : `${siteUrl}${route}`
    return `  <url>
    <loc>${location}</loc>
    <lastmod>${now}</lastmod>
  </url>`
  })
  .join('\n')}
</urlset>
`

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap, 'utf8')
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robots, 'utf8')
