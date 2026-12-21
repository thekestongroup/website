<script setup lang="ts">
// One chapter of a page's story (Story): a numbered label, big words, and a
// mockup that plays out once the chapter has landed. The chapter is a tall
// track (style.css, .chapter) with a screen-sized panel pinned inside it: the
// panel slides up, stays put while you read, then the next chapter's panel
// slides over it. The animations follow the track, not the pinned panel.
import { computed } from 'vue'
import { PageSection } from '@thekestongroup/ui'
import KineticText from './KineticText.vue'

const props = defineProps<{ n: number; count: number; label: string; title: string; description: string; flip?: boolean; background?: 'none' | 'surface' }>()
const self = computed(() => ({ viewTimelineName: `--chapter-${props.n}` }))
// Sinks back as the next chapter arrives (style.css, .chapter-sink).
const next = computed(() => (props.n < props.count ? { animationTimeline: `--chapter-${props.n + 1}` } : undefined))
const mine = computed(() => ({ animationTimeline: `--chapter-${props.n}` }))
</script>

<template>
  <div class="chapter relative" :style="self">
    <div :class="['chapter-card isolate sticky top-12 h-[calc(100dvh-3rem)] overflow-hidden rounded-t-[2rem] bg-background border-t border-ink/10 shadow-[0_-20px_60px_-20px_rgb(0_0_0/0.35)]', next && 'chapter-sink']" :style="next">
      <!-- Huge chapter number drifting behind, and the page's colour wiping
           away as the chapter arrives, like a cut. -->
      <span class="chapter-number pointer-events-none absolute -bottom-[0.2em] text-[45vw] leading-none font-bold text-ink/[0.04] tabular-nums lg:text-[28vw]" :class="flip ? 'left-0' : 'right-0'" :style="mine" aria-hidden="true">{{ String(n).padStart(2, '0') }}</span>
      <span class="chapter-wipe pointer-events-none absolute inset-0 z-10 bg-accent" :style="mine" aria-hidden="true" />
      <PageSection width="wide" padding="none" :background="background ?? (n % 2 ? 'surface' : 'none')" class="flex h-full items-center py-6 lg:py-12">
        <div class="grid items-center gap-6 lg:grid-cols-2 lg:gap-16">
          <div :class="['chapter-words flex flex-col gap-3 lg:gap-4', flip && 'lg:order-2']" :style="mine">
            <p class="flex items-center gap-3 text-sm font-bold tracking-wide text-accent-fg uppercase">
              <span class="tabular-nums">{{ String(n).padStart(2, '0') }} / {{ String(count).padStart(2, '0') }}</span>
              <span class="h-px w-8 bg-current" aria-hidden="true" />
              {{ label }}
            </p>
            <h2 class="text-3xl font-bold tracking-tight text-balance sm:text-5xl"><KineticText :text="title" :timeline="`--chapter-${n}`" /></h2>
            <p class="max-w-prose text-base text-pretty text-ink/65 sm:text-lg">{{ description }}</p>
            <slot name="text" />
          </div>
          <div class="chapter-media min-w-0" :style="mine">
            <div class="chapter-camera" :style="mine"><slot /></div>
          </div>
        </div>
      </PageSection>
    </div>
  </div>
</template>
