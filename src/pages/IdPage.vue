<script setup lang="ts">
// Keston ID: one login for everything, told as a story you scroll through.
import { Fingerprint, ShieldCheck, SlidersHorizontal } from '@lucide/vue'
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
import Story from '../components/Story.vue'
import StoryChapter from '../components/StoryChapter.vue'
import AppConnect from '../components/mockups/AppConnect.vue'
import Offboard from '../components/mockups/Offboard.vue'
import PasswordChaos from '../components/mockups/PasswordChaos.vue'
import Policies from '../components/mockups/Policies.vue'
import SignInCard from '../components/mockups/SignInCard.vue'
import { vReveal } from '../lib/motion'

const { t, tm, rt } = useI18n()
const label = (i: number) => rt((tm('id.story') as unknown[])[i] as never)
const points = computed(() => (tm('id.security.points') as { title: unknown; text: unknown }[]).map((i) => ({ title: rt(i.title as never), text: rt(i.text as never) })))
const icons = [Fingerprint, ShieldCheck, SlidersHorizontal]
</script>

<template>
  <PageHero orientation="horizontal" :headline="t('id.hero.headline')" :description="t('id.hero.description')" :ui="{ title: 'text-5xl sm:text-6xl' }">
    <template #title><KineticText :text="t('id.hero.title')" /></template>
    <template #actions><div><GetStarted /><ScrollCue /></div></template>
    <div class="hero-media"><AppConnect /></div>
  </PageHero>

  <Marquee key-path="id.marquee" />

  <Statement :text="t('id.chaos.description')" />

  <Story :count="4">
    <StoryChapter :n="1" :count="4" :label="label(0)" :title="t('id.chaos.title')" :description="t('id.chaos.description')">
      <PasswordChaos />
    </StoryChapter>
    <StoryChapter :n="2" :count="4" :label="label(1)" :title="t('id.apps.title')" :description="t('id.apps.description')" flip>
      <SignInCard />
    </StoryChapter>
    <StoryChapter :n="3" :count="4" :label="label(2)" :title="t('id.offboard.title')" :description="t('id.offboard.description')">
      <Offboard />
    </StoryChapter>
    <StoryChapter :n="4" :count="4" :label="label(3)" :title="t('id.security.title')" :description="t('id.security.description')" flip>
      <Policies />
    </StoryChapter>
  </Story>

  <PageSection padding="lg" width="wide" background="surface">
    <ul class="grid gap-4 md:grid-cols-3">
      <li v-for="(p, i) in points" :key="i" v-reveal="i">
        <Card class="scroll-pop h-full">
          <div class="flex flex-col gap-3">
            <component :is="icons[i]" class="size-8 text-accent-fg" aria-hidden="true" />
            <h3 class="text-xl font-bold">{{ p.title }}</h3>
            <p class="text-ink/65">{{ p.text }}</p>
          </div>
        </Card>
      </li>
    </ul>
  </PageSection>

  <Statement :text="t('id.teamIn.title')" />
  <PageSection padding="md" align="center" :description="t('id.teamIn.description')">
    <div class="flex justify-center"><GetStarted center /></div>
  </PageSection>

  <Faq key-path="id.faq" />
  <CtaSection />
</template>
