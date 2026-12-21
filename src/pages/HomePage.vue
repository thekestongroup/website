<script setup lang="ts">
// Home: everything working together, then each product.
import { ArrowRight, LogIn, LogOut, Settings2 } from '@lucide/vue'
import { Card, PageHero, PageSection } from '@thekestongroup/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Statement from '../components/Statement.vue'
import KineticText from '../components/KineticText.vue'
import CtaSection from '../components/CtaSection.vue'
import Faq from '../components/Faq.vue'
import GetStarted from '../components/GetStarted.vue'
import ScrollCue from '../components/ScrollCue.vue'
import HeroCluster from '../components/mockups/HeroCluster.vue'
import { vReveal } from '../lib/motion'

const { t, tm, rt } = useI18n()
const products = [
  { key: 'id', href: '/id/' },
  { key: 'admin', href: '/admin/' },
  { key: 'social', href: '/social/organisations/' },
]
// Where the pointer is on a card, for its glow.
function spot(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}
const together = computed(() => (tm('home.together.items') as { title: unknown; text: unknown }[]).map((i) => ({ title: rt(i.title as never), text: rt(i.text as never) })))
const togetherIcons = [LogIn, Settings2, LogOut]
</script>

<template>
  <PageHero orientation="horizontal" :headline="t('home.hero.headline')" :description="t('home.hero.description')" :ui="{ title: 'text-5xl sm:text-6xl' }">
    <template #title><KineticText :text="t('home.hero.title')" /></template>
    <template #actions><div><GetStarted /><ScrollCue /></div></template>
    <div class="hero-media"><HeroCluster /></div>
  </PageHero>

  <PageSection :title="t('home.products.title')" :description="t('home.products.description')" padding="lg" width="wide" background="surface" align="center">
    <ul class="grid gap-6 md:grid-cols-3">
      <li v-for="(p, i) in products" :key="p.key" v-reveal="i">
        <!-- Each app in its own colour, with a glow that follows the pointer
             (style.css, .app-card). -->
        <a :href="p.href" :data-for="p.key" class="app-card group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-focus" @pointermove="spot">
          <Card class="scroll-pop relative h-full overflow-hidden">
            <span class="app-card-wash" aria-hidden="true" />
            <span class="app-card-glow" aria-hidden="true" />
            <div class="relative flex h-full flex-col gap-3">
              <img :src="`/apps/${p.key}.svg`" alt="" class="app-card-icon size-14 rounded-2xl" />
              <h3 class="app-card-name text-xl font-bold">{{ t(`home.products.${p.key}.name`) }}</h3>
              <p class="text-2xl font-bold tracking-tight">{{ t(`home.products.${p.key}.tagline`) }}</p>
              <p class="flex-1 text-ink/65">{{ t(`home.products.${p.key}.text`) }}</p>
              <p class="app-card-name flex items-center gap-1 font-bold">{{ t('home.products.more') }} <ArrowRight class="size-4 transition group-hover:translate-x-1.5" aria-hidden="true" /></p>
            </div>
          </Card>
        </a>
      </li>
    </ul>
  </PageSection>

  <Statement :text="t('home.statement')" />

  <PageSection :title="t('home.together.title')" padding="lg" width="wide" :ui="{ title: 'text-4xl' }">
    <ol class="grid gap-8 md:grid-cols-3">
      <li v-for="(i, n) in together" :key="n" v-reveal="n" class="scroll-pop flex flex-col gap-3">
        <span class="flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-contrast"><component :is="togetherIcons[n]" class="size-7" aria-hidden="true" /></span>
        <h3 class="text-2xl font-bold">{{ i.title }}</h3>
        <p class="text-lg text-ink/65">{{ i.text }}</p>
      </li>
    </ol>
    <div v-reveal class="mt-12"><GetStarted /></div>
  </PageSection>

  <Faq key-path="home.faq" />
  <CtaSection />
</template>
