<script setup lang="ts">
// Keston Social for Organisations: the organisation's social hub.
import { PageHero, PageSection } from '@thekestongroup/ui'
import { useI18n } from 'vue-i18n'
import Statement from '../components/Statement.vue'
import Marquee from '../components/Marquee.vue'
import KineticText from '../components/KineticText.vue'
import CtaSection from '../components/CtaSection.vue'
import Faq from '../components/Faq.vue'
import ScrollCue from '../components/ScrollCue.vue'
import Story from '../components/Story.vue'
import StoryChapter from '../components/StoryChapter.vue'
import ChatPreview from '../components/mockups/ChatPreview.vue'
import FeatureGrid from '../components/FeatureGrid.vue'
import GetStarted from '../components/GetStarted.vue'
import CelebratePost from '../components/mockups/CelebratePost.vue'
import EmailVsChat from '../components/mockups/EmailVsChat.vue'
import Servers from '../components/mockups/Servers.vue'
import { vReveal } from '../lib/motion'

const { t, tm, rt } = useI18n()
const label = (i: number) => rt((tm('social.story') as unknown[])[i] as never)
</script>

<template>
  <PageHero orientation="horizontal" :headline="t('social.hero.headline')" :description="t('social.hero.description')" :ui="{ title: 'text-5xl sm:text-6xl' }">
    <template #title><KineticText :text="t('social.hero.title')" /></template>
    <template #actions><div><GetStarted /><ScrollCue /></div></template>
    <div class="hero-media"><ChatPreview /></div>
  </PageHero>

  <Marquee key-path="social.marquee" />

  <Statement :text="t('social.prefer.description')" />

  <PageSection :title="t('social.prefer.title')" :description="t('social.prefer.description')" padding="lg" width="wide" align="center" background="surface" :ui="{ title: 'text-4xl sm:text-5xl' }">
    <div v-reveal><EmailVsChat :email-label="t('social.prefer.email')" :chat-label="t('social.prefer.chat')" /></div>
    <div v-reveal class="mt-10 flex justify-center"><GetStarted center /></div>
  </PageSection>

  <Story :count="2">
    <StoryChapter :n="1" :count="2" :label="label(0)" :title="t('social.celebrate.title')" :description="t('social.celebrate.description')">
      <CelebratePost />
    </StoryChapter>
    <StoryChapter :n="2" :count="2" :label="label(1)" :title="t('social.servers.title')" :description="t('social.servers.description')" flip>
      <Servers />
    </StoryChapter>
  </Story>

  <FeatureGrid :title="t('social.features.title')" key-path="social.features.items" />

  <Faq key-path="social.faq" />
  <CtaSection />
</template>
