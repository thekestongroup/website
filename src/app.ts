// One page inside the shared header and footer. The same app is rendered to
// HTML at build time (scripts/prerender.ts, so search engines and link
// previews see every word) and then brought to life in the browser.
import { createSSRApp, h, type Component } from 'vue'
import { createI18n } from 'vue-i18n'
import { uiMessages } from '@thekestongroup/ui'
import SiteLayout from './components/SiteLayout.vue'
import en from './locales/en.json'

/** `app`: the Keston app the page is about (id, admin, social), for its colour. */
export function createPageApp(page: Component, app?: string) {
  const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: { en: { ...(uiMessages as Record<string, Record<string, unknown>>).en, ...en } },
  })
  return createSSRApp({ render: () => h(SiteLayout, { app }, { default: () => h(page) }) }).use(i18n)
}
