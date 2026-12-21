<script setup lang="ts">
// Keston ID: one sign-in with a passkey, then every app ticks open.
import { CircleCheck, KeyRound } from '@lucide/vue'
import { Button } from '@thekestongroup/ui'
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useInView, wait } from '../../lib/motion'
import MockFrame from './MockFrame.vue'

const { t } = useI18n()
const root = ref<HTMLElement>()
const { seen, instant } = useInView(root, 0.5)
const apps = ['social', 'admin', 'payroll', 'crm', 'files', 'helpdesk']
const step = ref(0)
const open = ref(0)
watch(seen, async () => {
  await wait(700, instant.value)
  step.value = 1
  for (let i = 0; i < apps.length; i++) {
    await wait(220, instant.value)
    open.value = i + 1
  }
  step.value = 2
})
</script>

<template>
  <div ref="root">
    <MockFrame title="Keston ID">
      <p class="text-lg font-bold">{{ t('mock.signIn.title') }}</p>
      <p class="mt-2 rounded-md border border-ink/15 bg-background px-3 py-2 text-ink/65">{{ t('mock.signIn.email') }}</p>
      <Button variant="primary" class="mt-3 w-full" tabindex="-1" :class="step === 1 && 'scale-[0.98]'"><KeyRound /> {{ t('mock.signIn.passkey') }}</Button>
      <ul class="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        <li v-for="(a, i) in apps" :key="a" :class="['flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm transition-colors', open > i ? 'bg-green-fg/15 font-bold' : 'bg-background text-ink/40']">
          <CircleCheck :class="['size-4 shrink-0', open > i ? 'text-green-fg' : 'text-ink/20']" /> <span class="truncate">{{ t(`mock.apps.${a}`) }}</span>
        </li>
      </ul>
      <p :class="['mt-3 text-center text-sm font-bold text-green-fg transition-opacity', step >= 2 ? 'opacity-100' : 'opacity-0']">{{ t('mock.signIn.signedIn') }}</p>
    </MockFrame>
  </div>
</template>
