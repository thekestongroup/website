<script setup lang="ts">
// Under a page's top: a nudge to scroll on into its story.
import { ChevronDown } from '@lucide/vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <p class="mt-6 flex items-center gap-2 text-sm font-bold text-ink/65">
    <ChevronDown class="cue size-5 text-accent-fg" aria-hidden="true" />
    {{ t('site.scrollCue') }}
  </p>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .cue { animation: bob 1.6s ease-in-out infinite; }
}
/* Centred on the text: as far above it as below. */
@keyframes bob {
  0%, 100% { translate: 0 -3px; }
  50% { translate: 0 3px; }
}
</style>
