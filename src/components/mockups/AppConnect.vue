<script setup lang="ts">
// Keston ID in the middle, lines out to every app, lighting up one by one.
import { BriefcaseBusiness, FolderOpen, Headset, LayoutDashboard, MessagesSquare, Wallet } from '@lucide/vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useInView } from '../../lib/motion'

const { t } = useI18n()
const root = ref<HTMLElement>()
const { seen, instant } = useInView(root)
const apps = [
  { key: 'social', icon: MessagesSquare, x: 22, y: 12 },
  { key: 'admin', icon: LayoutDashboard, x: 78, y: 12 },
  { key: 'payroll', icon: Wallet, x: 12, y: 52 },
  { key: 'crm', icon: BriefcaseBusiness, x: 88, y: 52 },
  { key: 'files', icon: FolderOpen, x: 22, y: 90 },
  { key: 'helpdesk', icon: Headset, x: 78, y: 90 },
]
</script>

<template>
  <div ref="root" aria-hidden="true" inert class="relative aspect-square w-full select-none sm:aspect-[4/3]">
    <svg class="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <line
        v-for="(a, i) in apps"
        :key="a.key"
        x1="50" y1="52" :x2="a.x" :y2="a.y"
        vector-effect="non-scaling-stroke"
        :class="['stroke-2', !instant && 'transition-colors duration-500', seen ? 'stroke-accent-fg' : 'stroke-ink/15']"
        :style="{ transitionDelay: `${300 + i * 200}ms` }"
        stroke-dasharray="6 5"
      />
    </svg>
    <div class="absolute top-[52%] left-1/2 flex -translate-1/2 flex-col items-center gap-1 rounded-2xl bg-accent px-3 py-2.5 text-sm text-accent-contrast shadow-xl sm:px-5 sm:py-4 sm:text-base">
      <img src="/favicon.svg" alt="" class="size-8 rounded-md bg-white p-1" />
      <span class="font-bold">Keston ID</span>
    </div>
    <div
      v-for="(a, i) in apps"
      :key="a.key"
      :class="[
        'absolute flex -translate-1/2 flex-col items-center gap-1 rounded-xl border bg-surface px-2 py-1.5 text-xs font-bold shadow-md sm:px-3 sm:py-2 sm:text-sm',
        !instant && 'transition-all duration-500',
        seen ? 'border-accent-fg/40 opacity-100' : 'border-ink/10 opacity-60',
      ]"
      :style="{ left: `${a.x}%`, top: `${a.y}%`, transitionDelay: `${400 + i * 200}ms` }"
    >
      <component :is="a.icon" class="size-5 text-accent-fg sm:size-6" />
      <span class="whitespace-nowrap">{{ t(`mock.apps.${a.key}`) }}</span>
    </div>
  </div>
</template>
