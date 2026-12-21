<script setup lang="ts">
// A page's story: its chapters (StoryChapter) pin to the screen one after
// another, each sliding up over the last while the one beneath sinks back.
// `count`: how many chapters, so each can watch the next one arrive.
import { computed } from 'vue'

const props = defineProps<{ count: number }>()
const scope = computed(() => Array.from({ length: props.count }, (_, i) => `--chapter-${i + 1}`).join(', '))
</script>

<template>
  <div class="story relative" :style="{ timelineScope: scope }">
    <slot />
  </div>
</template>
