<script setup lang="ts">
// Keston ID: one login for everything.
import { Fingerprint, ShieldCheck, SlidersHorizontal } from '@lucide/vue'
import { Card, PageHero, PageSection } from '@thekestongroup/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import CtaSection from '../components/CtaSection.vue'
import Faq from '../components/Faq.vue'
import Feature from '../components/Feature.vue'
import GetStarted from '../components/GetStarted.vue'
import AppConnect from '../components/mockups/AppConnect.vue'
import Offboard from '../components/mockups/Offboard.vue'
import PasswordChaos from '../components/mockups/PasswordChaos.vue'
import Policies from '../components/mockups/Policies.vue'
import SignInCard from '../components/mockups/SignInCard.vue'
import { vReveal } from '../lib/motion'

const { t, tm, rt } = useI18n()
const points = computed(() => (tm('id.security.points') as { title: unknown; text: unknown }[]).map((i) => ({ title: rt(i.title as never), text: rt(i.text as never) })))
const icons = [Fingerprint, ShieldCheck, SlidersHorizontal]
</script>

<template>
  <PageHero orientation="horizontal" :headline="t('id.hero.headline')" :title="t('id.hero.title')" :description="t('id.hero.description')" :ui="{ title: 'text-5xl sm:text-6xl' }">
    <template #actions><GetStarted /></template>
    <AppConnect />
  </PageHero>

  <Feature :title="t('id.chaos.title')" :description="t('id.chaos.description')" background="surface">
    <PasswordChaos />
  </Feature>

  <Feature :title="t('id.apps.title')" :description="t('id.apps.description')" flip>
    <SignInCard />
  </Feature>

  <Feature :title="t('id.offboard.title')" :description="t('id.offboard.description')" background="surface">
    <Offboard />
    <template #text><div class="mt-4"><GetStarted size="md" /></div></template>
  </Feature>

  <PageSection class="scroll-zoom" padding="lg" align="center" :title="t('id.teamIn.title')" :description="t('id.teamIn.description')" :ui="{ title: 'text-4xl sm:text-5xl' }" />

  <Feature :title="t('id.security.title')" :description="t('id.security.description')" background="surface" flip>
    <Policies />
    <template #text>
      <ul class="mt-4 flex flex-col gap-3">
        <li v-for="(p, i) in points" :key="i" v-reveal="i">
          <Card padding="sm">
            <div class="flex gap-3">
              <component :is="icons[i]" class="size-6 shrink-0 text-accent-fg" aria-hidden="true" />
              <div><h3 class="font-bold">{{ p.title }}</h3><p class="text-ink/65">{{ p.text }}</p></div>
            </div>
          </Card>
        </li>
      </ul>
    </template>
  </Feature>

  <Faq key-path="id.faq" />
  <CtaSection />
</template>
