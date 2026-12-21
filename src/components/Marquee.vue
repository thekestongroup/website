<script setup lang="ts">
// Huge words panning across the screen as you scroll: one row each way,
// the second in outline. `keyPath`: a list of short phrases in the locale file.
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{ keyPath: string }>()
const { tm, rt } = useI18n()
const phrases = computed(() => (tm(props.keyPath) as unknown[]).map((p) => rt(p as never)))
const row = computed(() => Array.from({ length: 3 }, () => phrases.value).flat())
</script>

<template>
  <div class="marquee overflow-hidden py-10 select-none sm:py-16" aria-hidden="true">
    <p class="marquee-row marquee-left flex w-max gap-10 text-6xl font-bold tracking-tight whitespace-nowrap sm:text-8xl">
      <span v-for="(p, i) in row" :key="i" class="flex items-center gap-10">{{ p }}<span class="text-accent-fg">✦</span></span>
    </p>
    <p class="marquee-row marquee-right marquee-outline mt-2 flex w-max gap-10 text-6xl font-bold tracking-tight whitespace-nowrap sm:text-8xl">
      <span v-for="(p, i) in row" :key="i" class="flex items-center gap-10">{{ p }}<span>✦</span></span>
    </p>
  </div>
</template>
