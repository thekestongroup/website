<script setup lang="ts">
// Keston ID: sticky notes of passwords, which fall away into one sign-in.
import { KeyRound } from '@lucide/vue'
import { Button } from '@thekestongroup/ui'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useInView } from '../../lib/motion'

const { t, tm, rt } = useI18n()
const root = ref<HTMLElement>()
const { seen, instant } = useInView(root, 0.5)
const notes = computed(() => (tm('mock.passwords.notes') as unknown[]).map((n) => rt(n as never)))
const spots = ['left-[2%] top-[4%] -rotate-6', 'left-[48%] top-[0%] rotate-3', 'left-[8%] top-[40%] rotate-2', 'left-[55%] top-[38%] -rotate-3', 'left-[0%] top-[74%] rotate-6', 'left-[50%] top-[74%] -rotate-2']
const colours = ['bg-yellow-fg/25', 'bg-blue-fg/20', 'bg-green-fg/20', 'bg-red-fg/20', 'bg-yellow-fg/25', 'bg-blue-fg/20']
</script>

<template>
  <div ref="root" aria-hidden="true" inert class="relative h-80 select-none sm:h-96">
    <div
      v-for="(n, i) in notes"
      :key="i"
      :class="[
        'absolute w-[45%] rounded-md p-3 font-mono text-sm shadow-md',
        spots[i],
        colours[i],
        !instant && 'transition-all duration-700',
        seen && 'pointer-events-none scale-50 opacity-0 blur-sm',
      ]"
      :style="{ transitionDelay: `${i * 120}ms` }"
    >
      {{ n }}
    </div>
    <div :class="['absolute inset-0 flex items-center justify-center', !instant && 'transition-all delay-700 duration-700', seen ? 'scale-100 opacity-100' : 'scale-75 opacity-0']">
      <div class="flex flex-col items-center gap-3 rounded-2xl border border-ink/15 bg-surface p-6 shadow-xl">
        <KeyRound class="size-10 text-accent-fg" />
        <p class="text-xl font-bold">{{ t('mock.passwords.one') }}</p>
        <Button variant="primary" tabindex="-1">{{ t('mock.signIn.passkey') }}</Button>
      </div>
    </div>
  </div>
</template>
