<script setup lang="ts">
// The last section on every page: one more nudge to get started.
import { PageSection } from '@thekestongroup/ui'
import { useI18n } from 'vue-i18n'
import { vReveal } from '../lib/motion'
import GetStarted from './GetStarted.vue'

const { t } = useI18n()
</script>

<template>
  <PageSection class="scroll-zoom" padding="lg" align="center" :ui="{ title: 'text-4xl sm:text-5xl' }" :title="t('site.cta.title')" :description="t('site.cta.description')">
    <div v-reveal class="flex justify-center">
      <GetStarted center />
    </div>
  </PageSection>
</template>
