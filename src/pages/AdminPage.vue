<script setup lang="ts">
// Keston Admin: easy admin, all in one place, told as a story you scroll through.
import { PageHero } from '@thekestongroup/ui'
import { useI18n } from 'vue-i18n'
import Statement from '../components/Statement.vue'
import Marquee from '../components/Marquee.vue'
import KineticText from '../components/KineticText.vue'
import CtaSection from '../components/CtaSection.vue'
import Faq from '../components/Faq.vue'
import FeatureGrid from '../components/FeatureGrid.vue'
import GetStarted from '../components/GetStarted.vue'
import ScrollCue from '../components/ScrollCue.vue'
import Story from '../components/Story.vue'
import StoryChapter from '../components/StoryChapter.vue'
import AdminOverview from '../components/mockups/AdminOverview.vue'
import AdminSync from '../components/mockups/AdminSync.vue'
import Offboard from '../components/mockups/Offboard.vue'

const { t, tm, rt } = useI18n()
const label = (i: number) => rt((tm('admin.story') as unknown[])[i] as never)
</script>

<template>
  <PageHero orientation="horizontal" :headline="t('admin.hero.headline')" :description="t('admin.hero.description')" :ui="{ title: 'text-5xl sm:text-6xl' }">
    <template #title><KineticText :text="t('admin.hero.title')" /></template>
    <template #actions><div><GetStarted /><ScrollCue /></div></template>
    <div class="hero-media"><AdminOverview /></div>
  </PageHero>

  <Marquee key-path="admin.marquee" />

  <Statement :text="t('admin.once.title')" />

  <Story :count="2">
    <StoryChapter :n="1" :count="2" :label="label(0)" :title="t('admin.once.title')" :description="t('admin.once.description')">
      <AdminSync />
    </StoryChapter>
    <StoryChapter :n="2" :count="2" :label="label(1)" :title="t('admin.people.title')" :description="t('admin.people.description')" flip>
      <Offboard />
    </StoryChapter>
  </Story>

  <FeatureGrid :title="t('admin.features.title')" key-path="admin.features.items" background="surface" />

  <Faq key-path="admin.faq" />
  <CtaSection />
</template>
