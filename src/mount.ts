import type { Component } from 'vue'
import { initTheme } from '@thekestongroup/ui'
import { createPageApp } from './app'
import './style.css'

/** Brings a pre-built page to life (or builds it, in development). */
export function mountPage(page: Component) {
  // Light, dark or the device's setting: the person's saved choice (Footer).
  initTheme()
  createPageApp(page).mount('#app')
}
