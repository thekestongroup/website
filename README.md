# thekestongroup.com

The Keston Group website, built with Keston UI (Vite + Vue). One real HTML file per page (Home, Keston ID, Keston Admin, Keston Social for Organisations, Contact, Privacy, Terms), deployed to GitHub Pages.

```sh
pnpm install
pnpm dev
```

Every page is pre-built as HTML at build time (`scripts/prerender.ts`), so search engines and link previews see the whole page. Words are in `src/locales/en.json`; share pictures are made with `sh scripts/og.sh`.
