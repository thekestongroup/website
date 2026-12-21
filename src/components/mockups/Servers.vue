<script setup lang="ts">
// Keston Social: an organisation's server, its channels lighting up.
import { Avatar } from '@thekestongroup/ui'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useInView } from '../../lib/motion'
import MockFrame from './MockFrame.vue'

const { t, tm, rt } = useI18n()
const root = ref<HTMLElement>()
const { seen, instant } = useInView(root, 0.5)
const channels = computed(() => (tm('mock.servers.channels') as unknown[]).map((c) => rt(c as never)))
const active = ref(1)
let timer: ReturnType<typeof setInterval> | undefined
watch(seen, () => {
  if (instant.value) return
  timer = setInterval(() => (active.value = (active.value + 1) % channels.value.length), 1400)
})
onBeforeUnmount(() => clearInterval(timer))
const members = computed(() => ['priya', 'tom', 'sam', 'ella', 'jack'].map((k) => t(`mock.people.${k}`)))
</script>

<template>
  <div ref="root">
    <MockFrame :title="t('mock.servers.title')">
      <div class="grid grid-cols-[auto_1fr] gap-4">
        <ul class="flex flex-col gap-1 text-sm">
          <li v-for="(c, i) in channels" :key="c" :class="['rounded-md px-3 py-1.5 transition-colors duration-300', i === active ? 'bg-accent text-accent-contrast font-bold' : 'text-ink/65']">{{ c }}</li>
        </ul>
        <div class="flex flex-col justify-between gap-4">
          <div class="flex flex-col gap-2">
            <div v-for="i in 3" :key="i" class="h-3 rounded-full bg-ink/10" :class="['w-full', 'w-4/5', 'w-2/3'][i - 1]" />
          </div>
          <div class="flex -space-x-2">
            <Avatar v-for="m in members" :key="m" :user="{ name: m }" size="sm" decorative class="ring-2 ring-surface" />
          </div>
        </div>
      </div>
    </MockFrame>
  </div>
</template>
