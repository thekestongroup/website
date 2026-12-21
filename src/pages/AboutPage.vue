<script setup lang="ts">
// About The Keston Group: what we make and how we build it.
import { Card, PageHero, PageSection } from '@thekestongroup/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import CtaSection from '../components/CtaSection.vue'
import HeroCluster from '../components/mockups/HeroCluster.vue'
import { vReveal } from '../lib/motion'

const { t, tm, rt } = useI18n()
const how = computed(() => (tm('about.how.items') as { title: unknown; text: unknown }[]).map((i) => ({ title: rt(i.title as never), text: rt(i.text as never) })))
const apps = ['id', 'admin', 'social']
const hrefs: Record<string, string> = { id: '/id/', admin: '/admin/', social: '/social/organisations/' }
</script>

<template>
  <PageHero orientation="horizontal" :headline="t('about.hero.headline')" :title="t('about.hero.title')" :description="t('about.hero.description')" :ui="{ title: 'text-5xl sm:text-6xl' }">
    <HeroCluster />
  </PageHero>

  <PageSection class="scroll-zoom" :title="t('about.what.title')" :description="t('about.what.description')" padding="lg" align="center" background="surface" :ui="{ title: 'text-4xl sm:text-5xl' }">
    <ul class="flex flex-wrap justify-center gap-4">
      <li v-for="(a, i) in apps" :key="a" v-reveal="i">
        <a :href="hrefs[a]" :data-for="a" class="nav-app scroll-pop flex items-center gap-3 rounded-2xl border border-ink/10 bg-background px-5 py-4 font-bold">
          <img :src="`/apps/${a}.svg`" alt="" class="size-10 rounded-[10px]" />
          {{ t(`home.products.${a}.name`) }}
        </a>
      </li>
    </ul>
  </PageSection>

  <PageSection :title="t('about.how.title')" padding="lg" width="wide">
    <ul class="grid gap-4 md:grid-cols-3">
      <li v-for="(i, n) in how" :key="n" v-reveal="n">
        <Card :title="i.title" :heading-level="3" class="scroll-pop h-full"><p class="text-ink/65">{{ i.text }}</p></Card>
      </li>
    </ul>
  </PageSection>

  <CtaSection />
</template>
