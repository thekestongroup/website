<script setup lang="ts">
// Every page: the header (the products, Contact and Get started; a menu on
// phones), the page, and the footer.
import { ArrowRight, ChevronDown } from '@lucide/vue'
import { AppLauncher, Button, kestonApps, Drawer, Footer, Header, Link, Popover } from '@thekestongroup/ui'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { CONTACT, GET_STARTED } from '../lib/links'

const { t } = useI18n()
const menu = ref(false)

// The products, each with its app icon. Hovering one (or being on its page)
// colours it in its app's colour; its page takes that colour throughout
// (`data-app` and `.nav-app` in style.css), and the move there animates.
const props = defineProps<{ app?: string }>()
// Our apps (the header's dropdown, and the phone menu): add new apps here,
// with their icon in public/apps/ and their colour in style.css (.nav-app).
const apps = computed(() => [
  { app: 'id', name: t('home.products.id.name'), tagline: t('home.products.id.tagline'), href: '/id/' },
  { app: 'admin', name: t('home.products.admin.name'), tagline: t('home.products.admin.tagline'), href: '/admin/' },
  { app: 'social', name: t('home.products.social.name'), tagline: t('home.products.social.tagline'), href: '/social/organisations/' },
])
// The app launcher (the grid button): the apps the site is about, plus
// Keston Utilities.
const launcherApps = computed(() => [
  ...kestonApps.filter((a) => a.id === 'id' || a.id === 'admin'),
  { id: 'social', label: t('home.products.social.name').replace(' for Orgs', ''), href: 'https://social.keston.co', icon: { light: '/apps/social.svg' } },
  ...kestonApps.filter((a) => a.id === 'utilities').map((a) => ({ ...a, label: t('site.footer.utilities') })),
])
const links = computed(() => [
  { label: t('site.nav.contact'), href: CONTACT },
  { label: t('site.nav.about'), href: '/about/' },
])

// "For Personal Use" / "For Organisations": ready, but hidden until the
// personal side has pages of its own.
const SHOW_AUDIENCE = false

const footer = computed(() => ({
  appName: t('site.name'),
  version: __APP_VERSION__,
  build: __APP_BUILD__ || undefined,
  links: [
    { label: t('site.footer.about'), href: '/about/', newTab: false },
    { label: t('site.footer.contact'), href: CONTACT, newTab: false },
    { label: t('site.footer.privacy'), href: '/privacy/', newTab: false },
    { label: t('site.footer.terms'), href: '/terms/', newTab: false },
  ],
  moreLinks: [{ label: t('site.footer.utilities'), href: 'https://utilities.keston.co', newTab: true }],
}))
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-background text-ink">
    <div v-if="SHOW_AUDIENCE" class="flex justify-center gap-4 bg-surface py-1.5 text-sm">
      <Link href="/social/" :icon="false">{{ t('site.audience.personal') }}</Link>
      <Link href="/" :icon="false" class="font-bold">{{ t('site.audience.organisations') }}</Link>
    </div>
    <Header
      :title="t('site.name')"
      logo="/favicon.svg"
      title-to="/"
      :sign-in="false"
      sticky
      menu
      :menu-open="menu"
      menu-controls="site-menu"
      :menu-label="t('site.nav.menu')"
      class="text-sm"
      :ui="{ menu: 'lg:hidden', title: 'text-sm' }"
      @menu="menu = true"
    >
      <nav class="ml-6 hidden items-center gap-1 lg:flex" :aria-label="t('site.nav.label')">
        <Popover :content="{ align: 'start' }" :ui="{ content: 'w-64 p-1.5 text-sm' }">
          <Button variant="ghost" size="sm" :class="props.app && 'bg-selected'">
            {{ t('site.nav.apps') }} <ChevronDown aria-hidden="true" />
          </Button>
          <template #content="{ close }">
            <p class="px-2 pt-1 pb-1.5 text-xs font-bold text-ink/65">{{ t('site.nav.apps') }}</p>
            <ul class="flex flex-col">
              <li v-for="a in apps" :key="a.app">
                <a
                  :href="a.href"
                  :aria-current="a.app === props.app ? 'page' : undefined"
                  :data-for="a.app"
                  class="nav-app flex items-center gap-2.5 rounded-md px-2 py-1.5 text-ink no-underline outline-none hover:bg-hover"
                  @click="close()"
                >
                  <img :src="`/apps/${a.app}.svg`" alt="" class="size-6 shrink-0 rounded-[6px]" />
                  <span class="flex min-w-0 flex-col">
                    <span class="leading-tight font-bold">{{ a.name }}</span>
                    <span class="truncate text-xs leading-tight text-ink/65">{{ a.tagline }}</span>
                  </span>
                </a>
              </li>
            </ul>
          </template>
        </Popover>
        <Button v-for="l in links" :key="l.href" as="a" :href="l.href" variant="ghost" size="sm">{{ l.label }}</Button>
      </nav>
      <template #trailing>
        <Button as="a" :href="GET_STARTED" variant="primary" size="sm" class="max-sm:hidden">{{ t('site.getStarted') }}</Button>
        <AppLauncher :apps="launcherApps" />
      </template>
    </Header>
    <!-- How far down the page you are, in the page's colour (style.css). -->
    <div class="scroll-progress pointer-events-none fixed inset-x-0 top-12 z-40 h-0.5 origin-left bg-accent" aria-hidden="true" />
    <Drawer id="site-menu" v-model:open="menu" :title="t('site.nav.menu')">
      <nav class="flex flex-col gap-1 pb-4" :aria-label="t('site.nav.label')">
        <p class="px-3 pt-1 text-xs font-bold text-ink/65">{{ t('site.nav.apps') }}</p>
        <a
          v-for="a in apps"
          :key="a.app"
          :href="a.href"
          :aria-current="a.app === props.app ? 'page' : undefined"
          :data-for="a.app"
          class="nav-app flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus"
        >
          <img :src="`/apps/${a.app}.svg`" alt="" class="size-7 rounded-[7px]" />
          <span class="flex flex-col"><span class="font-bold">{{ a.name }}</span><span class="text-sm text-ink/65">{{ a.tagline }}</span></span>
        </a>
        <a v-for="l in links" :key="l.href" :href="l.href" class="mt-1 rounded-lg px-3 py-3 text-lg font-bold hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus">{{ l.label }}</a>
        <Button as="a" :href="GET_STARTED" variant="primary" size="lg" class="mt-3">{{ t('site.getStarted') }} <ArrowRight aria-hidden="true" /></Button>
      </nav>
    </Drawer>
    <main class="flex-1 overflow-x-clip">
      <slot />
    </main>
    <Footer v-bind="footer" />
  </div>
</template>
