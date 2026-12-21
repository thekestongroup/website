<script setup lang="ts">
// "What would you prefer?": an inbox filling with RE: RE: FW: about one
// meeting (the count racing past 100), beside one clear chat.
import { CheckCheck, Mail } from '@lucide/vue'
import { Avatar, Badge } from '@thekestongroup/ui'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useInView, wait } from '../../lib/motion'
import MockFrame from './MockFrame.vue'

const { t, tm, rt } = useI18n()
defineProps<{ emailLabel: string; chatLabel: string }>()
const root = ref<HTMLElement>()
const { seen, instant } = useInView(root, 0.3)
const list = (k: string) => (tm(k) as unknown[]).map((x) => rt(x as never))
const subjects = computed(() => list('mock.email.subjects'))
const snippets = computed(() => list('mock.email.snippets'))
const people = computed(() => [t('mock.people.priya'), t('mock.people.tom'), t('mock.people.sam'), t('mock.people.jack'), t('mock.people.ella')])
const chat = computed(() => (tm('mock.chat.messages') as { who: unknown; text: unknown }[]).map((m) => ({ who: rt(m.who as never), text: rt(m.text as never) })))

const emails = ref(2)
const count = ref(2)
const messages = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
watch(seen, async () => {
  if (instant.value) {
    emails.value = 6
    count.value = 127
    messages.value = 3
    return
  }
  timer = setInterval(() => {
    if (emails.value < 6) emails.value++
    count.value = Math.min(127, count.value + 1 + Math.floor(count.value / 12))
    if (count.value >= 127) clearInterval(timer)
  }, 140)
  await wait(900, false)
  for (let i = 0; i < 3; i++) {
    messages.value++
    await wait(700, false)
  }
})
onBeforeUnmount(() => clearInterval(timer))
const shown = computed(() => subjects.value.slice(0, emails.value).map((s, i) => ({ s, snippet: snippets.value[i], from: people.value[i % 5]! })).reverse())
</script>

<template>
  <div ref="root" class="grid gap-6 md:grid-cols-2">
    <div class="scroll-from [--from:-6rem] [--turn:-4deg] flex flex-col gap-3">
      <p class="text-center text-lg font-bold text-ink/65">{{ emailLabel }}</p>
      <MockFrame :title="t('mock.email.inbox')">
        <div class="mb-3 flex items-center gap-2">
          <Mail class="size-5 text-ink/65" />
          <Badge color="red">{{ t('mock.email.count', { n: count >= 127 ? '127+' : count }) }}</Badge>
        </div>
        <TransitionGroup tag="ul" class="flex h-72 flex-col gap-2 overflow-hidden" enter-from-class="-translate-y-4 opacity-0" enter-active-class="transition duration-300">
          <li v-for="e in shown" :key="e.s" class="rounded-lg border border-ink/10 bg-background p-3">
            <p class="truncate text-sm font-bold">{{ e.from }}</p>
            <p class="truncate text-sm">{{ e.s }}</p>
            <p class="truncate text-xs text-ink/65">{{ e.snippet }}</p>
          </li>
        </TransitionGroup>
      </MockFrame>
    </div>
    <div class="scroll-from [--from:6rem] [--turn:4deg] flex flex-col gap-3">
      <p class="text-center text-lg font-bold text-ink/65">{{ chatLabel }}</p>
      <MockFrame :title="t('mock.chat.channel')">
        <TransitionGroup tag="ul" class="flex h-[19.75rem] flex-col justify-end gap-3" enter-from-class="translate-y-4 opacity-0" enter-active-class="transition duration-300">
          <li v-for="m in chat.slice(0, messages)" :key="m.text" class="flex items-start gap-3">
            <Avatar :user="{ name: t(`mock.people.${m.who}`) }" size="sm" decorative />
            <div class="min-w-0">
              <p class="text-sm font-bold">{{ t(`mock.people.${m.who}`) }}</p>
              <p class="rounded-lg rounded-tl-none bg-background px-3 py-2">{{ m.text }}</p>
            </div>
          </li>
          <li v-if="messages >= 3" key="seen" class="flex items-center justify-end gap-1 text-xs text-green-fg">
            <CheckCheck class="size-4" /> {{ t('mock.chat.seen') }}
          </li>
        </TransitionGroup>
      </MockFrame>
    </div>
  </div>
</template>
