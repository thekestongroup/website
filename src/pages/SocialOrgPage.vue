<script setup lang="ts">
// Keston Social for Organisations: the organisation's social hub.
import { PageHero, PageSection } from '@thekestongroup/ui'
import { useI18n } from 'vue-i18n'
import CtaSection from '../components/CtaSection.vue'
import Faq from '../components/Faq.vue'
import Feature from '../components/Feature.vue'
import FeatureGrid from '../components/FeatureGrid.vue'
import GetStarted from '../components/GetStarted.vue'
import CelebratePost from '../components/mockups/CelebratePost.vue'
import EmailVsChat from '../components/mockups/EmailVsChat.vue'
import Servers from '../components/mockups/Servers.vue'
import { vReveal } from '../lib/motion'

const { t } = useI18n()
</script>

<template>
  <PageHero orientation="horizontal" :headline="t('social.hero.headline')" :title="t('social.hero.title')" :description="t('social.hero.description')" :ui="{ title: 'text-5xl sm:text-6xl' }">
    <template #actions><GetStarted /></template>
    <CelebratePost />
  </PageHero>

  <PageSection :title="t('social.prefer.title')" :description="t('social.prefer.description')" padding="lg" width="wide" align="center" background="surface" :ui="{ title: 'text-4xl sm:text-5xl' }">
    <div v-reveal><EmailVsChat :email-label="t('social.prefer.email')" :chat-label="t('social.prefer.chat')" /></div>
    <div v-reveal class="mt-10 flex justify-center"><GetStarted center /></div>
  </PageSection>

  <Feature :title="t('social.celebrate.title')" :description="t('social.celebrate.description')">
    <CelebratePost />
  </Feature>

  <Feature :title="t('social.servers.title')" :description="t('social.servers.description')" background="surface" flip>
    <Servers />
  </Feature>

  <FeatureGrid :title="t('social.features.title')" key-path="social.features.items" />

  <Faq key-path="social.faq" />
  <CtaSection />
</template>
