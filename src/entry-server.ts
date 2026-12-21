// Build time only: each page as HTML, and what goes in its <head> (see
// scripts/prerender.ts).
import { renderToString } from 'vue/server-renderer'
import { createPageApp } from './app'
import { SITE } from './lib/links'
import { pages } from './pages'
import en from './locales/en.json'

export const names = Object.keys(pages)

/** The page's app, for <html data-app>. */
export const appOf = (name: string) => pages[name]!.app

export async function render(name: string): Promise<string> {
  return renderToString(createPageApp(pages[name]!.component, pages[name]!.app))
}

const words = (key: string) => key.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], en) as string
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Title, description, address, share picture and what it is. */
export function head(name: string): string {
  const p = pages[name]!
  const title = esc(words(p.title))
  const description = esc(words(p.description))
  const url = SITE + p.path
  const image = `${SITE}/og/${p.image}`
  const data = p.product
    ? { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.product, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', url, description: words(p.description), offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' }, publisher: { '@type': 'Organization', name: 'The Keston Group', url: SITE } }
    : name === 'home'
      ? { '@context': 'https://schema.org', '@type': 'Organization', name: 'The Keston Group', url: SITE, logo: `${SITE}/favicon.svg`, email: 'support@thekestongroup.com', telephone: '+44 1243 767070' }
      : undefined
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="The Keston Group" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    data ? `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>` : '',
  ].join('\n    ')
}

/** Every page, for sitemap.xml. */
export const sitemap = () =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(pages)
    .map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`
