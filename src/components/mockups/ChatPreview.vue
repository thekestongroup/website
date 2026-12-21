<script setup lang="ts">
// Keston Social: a channel where the plan gets sorted in three messages,
// then someone starts typing.
import { Avatar } from '@thekestongroup/ui'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useInView, wait } from '../../lib/motion'
import MockFrame from './MockFrame.vue'

const { t, tm, rt } = useI18n()
const root = ref<HTMLElement>()
const { seen, instant } = useInView(root, 0.4)
const chat = computed(() => (tm('mock.chat.messages') as { who: unknown; text: unknown }[]).map((m) => ({ who: rt(m.who as never), text: rt(m.text as never) })))
const shown = ref(0)
watch(seen, async () => {
  for (let i = 0; i < 3; i++) {
    await wait(i ? 900 : 300, instant.value)
    shown.value = i + 1
  }
})
</script>

<template>
  <div ref="root">
    <MockFrame :title="t('mock.chat.channel')">
      <TransitionGroup tag="ul" class="flex min-h-64 flex-col justify-end gap-3" enter-from-class="translate-y-4 opacity-0" enter-active-class="transition duration-300">
        <li v-for="m in chat.slice(0, shown)" :key="m.text" class="flex items-start gap-3">
          <Avatar :user="{ name: t(`mock.people.${m.who}`) }" size="sm" decorative />
          <div class="min-w-0">
            <p class="text-sm font-bold">{{ t(`mock.people.${m.who}`) }}</p>
            <p class="rounded-lg rounded-tl-none bg-background px-3 py-2">{{ m.text }}</p>
          </div>
        </li>
        <li v-if="shown >= 3" key="typing" class="flex items-center gap-1.5 pl-11 text-ink/40" :aria-label="t('mock.chat.typing')">
          <span v-for="i in 3" :key="i" class="dot size-2 rounded-full bg-current" :style="{ animationDelay: `${i * 150}ms` }" />
        </li>
      </TransitionGroup>
    </MockFrame>
  </div>
</template>

<style scoped>
@keyframes blink { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
.dot { animation: blink 1s ease-in-out infinite; }
</style>
