<script setup lang="ts">
// Home: everything working together, then each product.
import { ArrowRight, KeyRound, LayoutDashboard, LogIn, LogOut, MessagesSquare, Settings2 } from '@lucide/vue'
import { Card, PageHero, PageSection } from '@thekestongroup/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Statement from '../components/Statement.vue'
import Marquee from '../components/Marquee.vue'
import KineticText from '../components/KineticText.vue'
import CtaSection from '../components/CtaSection.vue'
import Faq from '../components/Faq.vue'
import GetStarted from '../components/GetStarted.vue'
import ScrollCue from '../components/ScrollCue.vue'
import HeroCluster from '../components/mockups/HeroCluster.vue'
import { vReveal } from '../lib/motion'

const { t, tm, rt } = useI18n()
const products = [
  { key: 'id', href: '/id/', icon: KeyRound },
  { key: 'admin', href: '/admin/', icon: LayoutDashboard },
  { key: 'social', href: '/social/organisations/', icon: MessagesSquare },
]
const together = computed(() => (tm('home.together.items') as { title: unknown; text: unknown }[]).map((i) => ({ title: rt(i.title as never), text: rt(i.text as never) })))
const togetherIcons = [LogIn, Settings2, LogOut]
</script>

<template>
  <PageHero orientation="horizontal" :headline="t('home.hero.headline')" :description="t('home.hero.description')" :ui="{ title: 'text-5xl sm:text-6xl' }">
    <template #title><KineticText :text="t('home.hero.title')" /></template>
    <template #actions><div><GetStarted /><ScrollCue /></div></template>
    <div class="hero-media"><HeroCluster /></div>
  </PageHero>

  <Marquee key-path="home.marquee" />

  <PageSection :title="t('home.products.title')" :description="t('home.products.description')" padding="lg" width="wide" background="surface" align="center">
    <ul class="grid gap-6 md:grid-cols-3">
      <li v-for="(p, i) in products" :key="p.key" v-reveal="i">
        <a :href="p.href" class="group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-focus">
          <Card class="scroll-pop h-full transition group-hover:-translate-y-1 group-hover:shadow-xl">
            <div class="flex h-full flex-col gap-3">
              <component :is="p.icon" class="size-10 text-accent-fg" aria-hidden="true" />
              <h3 class="text-xl font-bold">{{ t(`home.products.${p.key}.name`) }}</h3>
              <p class="text-2xl font-bold tracking-tight">{{ t(`home.products.${p.key}.tagline`) }}</p>
              <p class="flex-1 text-ink/65">{{ t(`home.products.${p.key}.text`) }}</p>
              <p class="flex items-center gap-1 font-bold text-accent-fg">{{ t('home.products.more') }} <ArrowRight class="size-4 transition group-hover:translate-x-1" aria-hidden="true" /></p>
            </div>
          </Card>
        </a>
      </li>
    </ul>
  </PageSection>

  <Statement :text="t('home.hero.description')" />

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
