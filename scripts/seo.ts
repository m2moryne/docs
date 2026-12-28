/**
 * Runs after `vite build`. From the pages in src/lib/seo.ts it writes dist/<page>/index.html (the
 * app's index.html with that page's title, description and URL, so crawlers and link previews that
 * don't run JavaScript see the right page), dist/sitemap.xml and dist/robots.txt.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { docsMeta, docsNav, SITE_URL } from '../src/lib/seo.ts'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const template = readFileSync(`${dist}index.html`, 'utf8')

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function pageHtml(title: string, description: string, path: string) {
  const url = escape(SITE_URL + path)
  const [t, d] = [escape(title), escape(description)]
  const replacements: Array<[RegExp, string]> = [
    [/<title>[^<]*<\/title>/, `<title>${t}</title>`],
    [/(<meta\s+name="description"\s+content=")[^"]*"/, `$1${d}"`],
    [/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`],
    [/(<meta property="og:title" content=")[^"]*"/, `$1${t}"`],
    [/(<meta\s+property="og:description"\s+content=")[^"]*"/, `$1${d}"`],
    [/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`],
    [/(<meta name="twitter:title" content=")[^"]*"/, `$1${t}"`],
    [/(<meta\s+name="twitter:description"\s+content=")[^"]*"/, `$1${d}"`],
  ]
  return replacements.reduce((html, [pattern, value]) => {
    if (!pattern.test(html)) throw new Error(`index.html has no tag matching ${pattern}`)
    return html.replace(pattern, value)
  }, template)
}

const pages = docsNav.flatMap((group) => group.items).map((item) => ({
  path: item.id === 'introduction' ? '/' : `/${item.id}`,
  title: item.id === 'introduction' ? docsMeta.title : `${item.label} | Oryne docs`,
  description: item.id === 'introduction' ? docsMeta.description : `${item.label}: ${docsMeta.description}`,
}))

for (const page of pages) {
  const dir = page.path === '/' ? dist : `${dist}${page.path.slice(1)}/`
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}index.html`, pageHtml(page.title, page.description, page.path))
}

const today = new Date().toISOString().slice(0, 10)
writeFileSync(
  `${dist}sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page.path === '/' ? '1.0' : '0.7'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`,
)
writeFileSync(`${dist}robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`SEO: ${pages.length} pages, sitemap.xml and robots.txt written to dist/`)
