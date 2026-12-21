<script setup lang="ts">
// A selling point: big words on one side, a mockup playing out on the other
// (swapping sides each time with `flip`).
import { PageSection } from '@thekestongroup/ui'
import { vReveal } from '../lib/motion'

defineProps<{ title: string; description: string; flip?: boolean; background?: 'none' | 'surface' }>()
</script>

<template>
  <PageSection padding="lg" width="wide" :background="background">
    <div class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div v-reveal :class="['scroll-drift flex flex-col gap-4', flip ? 'lg:order-2 [--drift:4rem]' : '[--drift:-4rem]']">
        <h2 class="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{{ title }}</h2>
        <p class="max-w-prose text-lg text-pretty text-ink/65">{{ description }}</p>
        <slot name="text" />
      </div>
      <div v-reveal="1" class="min-w-0">
        <div class="scroll-tilt"><slot /></div>
      </div>
    </div>
  </PageSection>
</template>
