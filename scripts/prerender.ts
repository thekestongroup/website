// After the build: put each page's HTML and <head> into its index.html, so
// the site works (and is read in full by search engines and link previews)
// before any JavaScript runs. Also writes sitemap.xml.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Keston UI's Popover checks `instanceof HTMLElement` while rendering, which
// doesn't exist outside a browser. (To fix in Keston UI.)
;(globalThis as Record<string, unknown>).HTMLElement ??= class HTMLElement {}

const root = resolve(import.meta.dirname, '..')
const server = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)
for (const name of server.names as string[]) {
  const file = resolve(root, 'dist', name === 'home' ? '' : name, 'index.html')
  let html = readFileSync(file, 'utf8')
  for (const mark of ['<div id="app"></div>', '<!--head-->']) if (!html.includes(mark)) throw new Error(`${file}: no ${mark}`)
  const app = server.appOf(name)
  if (app) html = html.replace('<html lang="en-GB"', `<html lang="en-GB" data-app="${app}"`)
  html = html.replace('<!--head-->', server.head(name)).replace('<div id="app"></div>', `<div id="app">${await server.render(name)}</div>`)
  writeFileSync(file, html)
  console.log(`prerendered ${name}`)
}
writeFileSync(resolve(root, 'dist/sitemap.xml'), server.sitemap())
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true })
