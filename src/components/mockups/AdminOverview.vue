<script setup lang="ts">
// Keston Admin: the organisation at a glance, the numbers counting up.
import { AppWindow, UserPlus, Users, UsersRound } from '@lucide/vue'
import { Button } from '@thekestongroup/ui'
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useInView } from '../../lib/motion'
import MockFrame from './MockFrame.vue'

const { t } = useI18n()
const root = ref<HTMLElement>()
const { seen, instant } = useInView(root, 0.4)
const target = { people: 248, groups: 14, apps: 9 }
const n = ref({ people: 0, groups: 0, apps: 0 })
watch(seen, () => {
  if (instant.value) return void (n.value = { ...target })
  const start = performance.now()
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / 1400)
    const e = 1 - (1 - p) ** 3
    n.value = { people: Math.round(target.people * e), groups: Math.round(target.groups * e), apps: Math.round(target.apps * e) }
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
})
</script>

<template>
  <div ref="root">
    <MockFrame :title="`${t('mock.org')} · Keston Admin`">
      <div class="grid grid-cols-3 gap-3">
        <div class="rounded-lg bg-background p-3"><Users class="size-5 text-accent-fg" /><p class="mt-2 text-2xl font-bold">{{ n.people }}</p><p class="text-xs text-ink/65">{{ t('mock.admin.users') }}</p></div>
        <div class="rounded-lg bg-background p-3"><UsersRound class="size-5 text-accent-fg" /><p class="mt-2 text-2xl font-bold">{{ n.groups }}</p><p class="text-xs text-ink/65">{{ t('mock.admin.groups') }}</p></div>
        <div class="rounded-lg bg-background p-3"><AppWindow class="size-5 text-accent-fg" /><p class="mt-2 text-2xl font-bold">{{ n.apps }}</p><p class="text-xs text-ink/65">{{ t('mock.admin.apps') }}</p></div>
      </div>
      <div class="mt-4 flex flex-col gap-2">
        <div v-for="k in ['priya', 'tom', 'sam']" :key="k" class="flex items-center justify-between rounded-lg bg-background px-3 py-2 text-sm">
          <span class="font-bold">{{ t(`mock.people.${k}`) }}</span><span class="text-ink/65">{{ t(`mock.people.${k}Role`) }}</span>
        </div>
      </div>
      <Button size="sm" class="mt-4" tabindex="-1"><UserPlus /> {{ t('mock.admin.add') }}</Button>
    </MockFrame>
  </div>
</template>
