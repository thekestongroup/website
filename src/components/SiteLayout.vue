<script setup lang="ts">
// Every page: the header (the products, Contact and Get started; a menu on
// phones), the page, and the footer.
import { ArrowRight } from '@lucide/vue'
import { AppLauncher, Button, Drawer, Footer, Header, Link } from '@thekestongroup/ui'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { CONTACT, GET_STARTED } from '../lib/links'

const { t } = useI18n()
const menu = ref(false)

// The products, each with its app icon. Hovering one (or being on its page)
// colours it in its app's colour; its page takes that colour throughout
// (`data-app` and `.nav-app` in style.css), and the move there animates.
const props = defineProps<{ app?: string }>()
const nav = computed(() => [
  { app: 'id', label: t('site.nav.id'), href: '/id/' },
  { app: 'admin', label: t('site.nav.admin'), href: '/admin/' },
  { app: 'social', label: t('site.nav.social'), href: '/social/organisations/' },
  { app: undefined, label: t('site.nav.contact'), href: CONTACT },
])

// "For Personal Use" / "For Organisations": ready, but hidden until the
// personal side has pages of its own.
const SHOW_AUDIENCE = false

const footer = computed(() => ({
  appName: t('site.name'),
  version: __APP_VERSION__,
  build: __APP_BUILD__ || undefined,
  links: [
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
      <nav class="ml-6 hidden items-center gap-5 lg:flex" :aria-label="t('site.nav.label')">
        <Button
          v-for="n in nav"
          :key="n.href"
          as="a"
          :href="n.href"
          variant="ghost"
          size="sm"
          :aria-current="n.app && n.app === props.app ? 'page' : undefined"
          class="nav-app"
          :data-for="n.app"
        >
          <img v-if="n.app" :src="`/apps/${n.app}.svg`" alt="" class="size-5 rounded-[5px]" />
          {{ n.label }}
        </Button>
      </nav>
      <template #trailing>
        <Button as="a" :href="GET_STARTED" variant="primary" size="sm" class="max-sm:hidden">{{ t('site.getStarted') }}</Button>
        <AppLauncher />
      </template>
    </Header>
    <!-- How far down the page you are, in the page's colour (style.css). -->
    <div class="scroll-progress pointer-events-none fixed inset-x-0 top-12 z-40 h-0.5 origin-left bg-accent" aria-hidden="true" />
    <Drawer id="site-menu" v-model:open="menu" :title="t('site.nav.menu')">
      <nav class="flex flex-col gap-1 pb-4" :aria-label="t('site.nav.label')">
        <a
          v-for="n in nav"
          :key="n.href"
          :href="n.href"
          :aria-current="n.app && n.app === props.app ? 'page' : undefined"
          class="nav-app flex items-center gap-3 rounded-lg px-3 py-3 text-lg font-bold hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus"
          :data-for="n.app"
        >
          <img v-if="n.app" :src="`/apps/${n.app}.svg`" alt="" class="size-7 rounded-lg" />
          {{ n.label }}
        </a>
        <Button as="a" :href="GET_STARTED" variant="primary" size="lg" class="mt-3">{{ t('site.getStarted') }} <ArrowRight aria-hidden="true" /></Button>
      </nav>
    </Drawer>
    <main class="flex-1 overflow-x-clip">
      <slot />
    </main>
    <Footer v-bind="footer" />
  </div>
</template>
