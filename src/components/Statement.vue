<script setup lang="ts">
// A full-screen statement that holds still while you scroll, lighting up
// word by word as the camera pushes in. The last words in the page's colour.
// (style.css: .statement)
import { computed, useId } from 'vue'

const props = defineProps<{ text: string }>()
const name = `--statement-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
const words = computed(() => props.text.split(/\s+/).filter(Boolean))
</script>

<template>
  <section class="statement relative" :style="{ viewTimelineName: name }">
    <div class="sticky top-12 flex h-[calc(100dvh-3rem)] items-center justify-center overflow-hidden px-6">
      <p class="statement-text max-w-6xl text-center text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-7xl lg:text-8xl" :style="{ animationTimeline: name }">
        <template v-for="(w, i) in words" :key="i">
          <span :class="['sw', i >= Math.ceil(words.length / 2) && 'text-accent-fg']" :style="{ '--i': i, '--n': words.length, animationTimeline: name }">{{ w }}</span>{{ i < words.length - 1 ? ' ' : '' }}
        </template>
      </p>
    </div>
  </section>
</template>
