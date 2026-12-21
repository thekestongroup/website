// Every page: its component, address and what search engines and link
// previews show (keys in locales/en.json).
import type { Component } from 'vue'
import AboutPage from './pages/AboutPage.vue'
import AdminPage from './pages/AdminPage.vue'
import ContactPage from './pages/ContactPage.vue'
import HomePage from './pages/HomePage.vue'
import IdPage from './pages/IdPage.vue'
import PrivacyPage from './pages/PrivacyPage.vue'
import SocialOrgPage from './pages/SocialOrgPage.vue'
import TermsPage from './pages/TermsPage.vue'

export interface PageInfo {
  component: Component
  /** Its address on the site. */
  path: string
  /** Its title and description in the locale file (or the words, for the legal pages). */
  title: string
  description: string
  /** Share picture, in public/og/. */
  image: string
  /** The Keston app it's about, which gives the page that app's colour (style.css). */
  app?: 'id' | 'admin' | 'social'
  /** What it is, for search engines: a product (its name) or the organisation. */
  product?: string
}

export const pages: Record<string, PageInfo> = {
  home: { component: HomePage, path: '/', title: 'home.title', description: 'home.description', image: 'home.png' },
  id: { component: IdPage, path: '/id/', title: 'id.title', description: 'id.description', image: 'id.png', app: 'id', product: 'Keston ID' },
  admin: { component: AdminPage, path: '/admin/', title: 'admin.title', description: 'admin.description', image: 'admin.png', app: 'admin', product: 'Keston Admin' },
  'social/organisations': {
    component: SocialOrgPage,
    path: '/social/organisations/',
    title: 'social.title',
    description: 'social.description',
    image: 'social.png',
    app: 'social',
    product: 'Keston Social for Orgs',
  },
  contact: { component: ContactPage, path: '/contact/', title: 'contact.title', description: 'contact.description', image: 'home.png' },
  about: { component: AboutPage, path: '/about/', title: 'about.title', description: 'about.description', image: 'home.png' },
  privacy: { component: PrivacyPage, path: '/privacy/', title: 'legal.privacy', description: 'legal.privacyDescription', image: 'home.png' },
  terms: { component: TermsPage, path: '/terms/', title: 'legal.terms', description: 'legal.termsDescription', image: 'home.png' },
}
