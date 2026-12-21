<script setup lang="ts">
// Keston Admin: easy admin, all in one place.
import { PageHero } from '@thekestongroup/ui'
import { useI18n } from 'vue-i18n'
import CtaSection from '../components/CtaSection.vue'
import Faq from '../components/Faq.vue'
import Feature from '../components/Feature.vue'
import FeatureGrid from '../components/FeatureGrid.vue'
import GetStarted from '../components/GetStarted.vue'
import AdminOverview from '../components/mockups/AdminOverview.vue'
import AdminSync from '../components/mockups/AdminSync.vue'
import Offboard from '../components/mockups/Offboard.vue'

const { t } = useI18n()
</script>

<template>
  <PageHero orientation="horizontal" :headline="t('admin.hero.headline')" :title="t('admin.hero.title')" :description="t('admin.hero.description')" :ui="{ title: 'text-5xl sm:text-6xl' }">
    <template #actions><GetStarted /></template>
    <AdminOverview />
  </PageHero>

  <Feature :title="t('admin.once.title')" :description="t('admin.once.description')" background="surface">
    <AdminSync />
  </Feature>

  <Feature :title="t('admin.people.title')" :description="t('admin.people.description')" flip>
    <Offboard />
    <template #text><div class="mt-4"><GetStarted size="md" /></div></template>
  </Feature>

  <FeatureGrid :title="t('admin.features.title')" key-path="admin.features.items" background="surface" />

  <Faq key-path="admin.faq" />
  <CtaSection />
</template>
