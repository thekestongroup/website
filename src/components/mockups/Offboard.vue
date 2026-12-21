<script setup lang="ts">
// Keston Admin: the people list. The pointer goes to the leaver, presses
// Disable, and they're out of everything.
import { MousePointer2 } from '@lucide/vue'
import { Alert, Avatar, Badge, Button } from '@thekestongroup/ui'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useInView, wait } from '../../lib/motion'
import MockFrame from './MockFrame.vue'

const { t } = useI18n()
const root = ref<HTMLElement>()
const { seen, instant } = useInView(root, 0.5)
const step = ref(0) // 0 still, 1 pointer moving, 2 pressed, 3 done
const people = computed(() => [
  { name: t('mock.people.priya'), role: t('mock.people.priyaRole') },
  { name: t('mock.people.tom'), role: t('mock.people.tomRole') },
  { name: t('mock.people.leaver'), role: t('mock.people.leaverRole'), leaver: true },
  { name: t('mock.people.sam'), role: t('mock.people.samRole') },
])
watch(seen, async () => {
  step.value = 1
  await wait(1100, instant.value)
  step.value = 2
  await wait(400, instant.value)
  step.value = 3
})
</script>

<template>
  <div ref="root">
    <MockFrame :title="`${t('mock.org')} · ${t('mock.offboard.title')}`">
      <ul class="flex flex-col divide-y divide-ink/10">
        <li v-for="p in people" :key="p.name" :class="['relative flex items-center gap-3 py-3', p.leaver && step >= 3 && 'opacity-50']">
          <Avatar :user="{ name: p.name }" size="sm" decorative />
          <div class="min-w-0 flex-1">
            <p class="truncate font-bold">{{ p.name }}</p>
            <p class="truncate text-sm text-ink/65">{{ p.role }}</p>
          </div>
          <template v-if="p.leaver">
            <Badge v-if="step >= 3" color="red">{{ t('mock.offboard.disabled') }}</Badge>
            <Button v-else size="sm" tabindex="-1" :class="step === 2 && 'scale-95'">{{ t('mock.offboard.disable') }}</Button>
            <MousePointer2
              :class="['pointer-events-none absolute size-6 fill-ink text-surface drop-shadow transition-all duration-1000 ease-out', step === 0 ? '-right-10 top-24 opacity-0' : step < 3 ? 'right-6 top-7 opacity-100' : 'right-2 top-10 opacity-0']"
            />
          </template>
          <Badge v-else color="green">{{ t('mock.offboard.active') }}</Badge>
        </li>
      </ul>
      <Alert v-if="step >= 3" type="success" :title="t('mock.offboard.result')" class="mt-3" />
    </MockFrame>
  </div>
</template>
