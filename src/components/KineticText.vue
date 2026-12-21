<script setup lang="ts">
// Words that hit the screen one by one, like titles in an edit. With
// `timeline` (a scroll timeline's name), they follow the scrolling;
// without it, they play once as the page opens. (style.css: .kw)
import { computed } from 'vue'

const props = defineProps<{ text: string; timeline?: string }>()
const words = computed(() => props.text.split(/\s+/).filter(Boolean))
</script>

<template>
  <span :aria-label="text" role="text">
    <template v-for="(w, i) in words" :key="i">
      <span class="kw-clip" aria-hidden="true"><span :class="['kw inline-block', timeline ? 'kw-scroll' : 'kw-load']" :style="{ '--i': i, animationTimeline: timeline }">{{ w }}</span></span>{{ i < words.length - 1 ? ' ' : '' }}
    </template>
  </span>
</template>
