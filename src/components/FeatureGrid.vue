<script setup lang="ts">
// A grid of short points (title and a line each).
import { Card, PageSection } from '@thekestongroup/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { vReveal } from '../lib/motion'

const { tm, rt } = useI18n()
const props = defineProps<{ title: string; keyPath: string; background?: 'none' | 'surface' }>()
const items = computed(() => (tm(props.keyPath) as { title: unknown; text: unknown }[]).map((i) => ({ title: rt(i.title as never), text: rt(i.text as never) })))
</script>

<template>
  <PageSection :title="title" padding="lg" width="wide" :background="background">
    <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="(i, n) in items" :key="n" v-reveal="n % 3">
        <Card :title="i.title" :heading-level="3" class="scroll-pop h-full">
          <p class="text-ink/65">{{ i.text }}</p>
        </Card>
      </li>
    </ul>
  </PageSection>
</template>
