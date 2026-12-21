<script setup lang="ts">
// Keston Admin: one setting changes, and every app ticks "updated".
import { CircleCheck, LoaderCircle } from '@lucide/vue'
import { Badge } from '@thekestongroup/ui'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useInView, wait } from '../../lib/motion'
import MockFrame from './MockFrame.vue'

const { t, tm, rt } = useI18n()
const root = ref<HTMLElement>()
const { seen, instant } = useInView(root, 0.5)
const places = computed(() => (tm('mock.admin.places') as unknown[]).map((p) => rt(p as never)))
const changed = ref(false)
const done = ref(0)
watch(seen, async () => {
  await wait(600, instant.value)
  changed.value = true
  for (let i = 0; i < places.value.length; i++) {
    await wait(350, instant.value)
    done.value = i + 1
  }
})
</script>

<template>
  <div ref="root">
    <MockFrame :title="`${t('mock.org')} · Keston Admin`">
      <div class="flex items-center justify-between gap-3 rounded-lg border border-ink/10 bg-background p-3">
        <span class="font-bold">{{ t('mock.admin.setting') }}</span>
        <span :class="['rounded-md border px-3 py-1 font-bold transition-colors', changed ? 'border-accent-fg text-accent-fg' : 'border-ink/15']">{{ changed ? t('mock.admin.to') : t('mock.admin.from') }}</span>
      </div>
      <p class="mt-4 mb-2 text-sm font-bold text-ink/65">{{ t('mock.admin.updated') }}</p>
      <ul class="flex flex-col gap-2">
        <li v-for="(p, i) in places" :key="p" class="flex items-center justify-between gap-3 rounded-lg bg-background px-3 py-2">
          <span>{{ p }}</span>
          <Badge v-if="done > i" color="green"><template #leading><CircleCheck class="size-3.5" /></template>{{ t('mock.admin.saved') }}</Badge>
          <LoaderCircle v-else-if="changed" class="size-4 animate-spin text-ink/40" />
          <span v-else class="h-4 w-16 rounded-full bg-ink/10" />
        </li>
      </ul>
    </MockFrame>
  </div>
</template>
