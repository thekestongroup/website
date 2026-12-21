<script setup lang="ts">
// Keston ID: conditional access rules, switching on one by one.
import { Switch } from '@thekestongroup/ui'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useInView, wait } from '../../lib/motion'
import MockFrame from './MockFrame.vue'

const { t, tm, rt } = useI18n()
const root = ref<HTMLElement>()
const { seen, instant } = useInView(root, 0.5)
const rules = computed(() => (tm('mock.policy.rules') as { name: unknown; action: unknown }[]).map((r) => ({ name: rt(r.name as never), action: rt(r.action as never) })))
const on = ref<boolean[]>([false, false, false])
watch(seen, async () => {
  for (let i = 0; i < on.value.length; i++) {
    await wait(450, instant.value)
    on.value[i] = true
  }
})
</script>

<template>
  <div ref="root">
    <MockFrame :title="t('mock.policy.title')">
      <ul class="flex flex-col gap-3">
        <li v-for="(r, i) in rules" :key="i" class="flex items-center gap-3 rounded-lg border border-ink/10 bg-background p-3">
          <div class="min-w-0 flex-1">
            <p class="font-bold">{{ r.name }}</p>
            <p class="text-sm text-ink/65">{{ r.action }}</p>
          </div>
          <Switch v-model="on[i]" :label="t('mock.policy.on')" hide-label />
        </li>
      </ul>
    </MockFrame>
  </div>
</template>
