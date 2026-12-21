<script setup lang="ts">
// Keston Social: a shout-out in the feed, with the likes, replies and
// reposts counting up and hearts floating off.
import { Heart, MessageCircle, Repeat2 } from '@lucide/vue'
import { Avatar } from '@thekestongroup/ui'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useInView } from '../../lib/motion'
import MockFrame from './MockFrame.vue'

const { t } = useI18n()
const root = ref<HTMLElement>()
const { seen, instant } = useInView(root, 0.5)
const target = computed(() => ({ likes: Number(t('mock.post.likes')), replies: Number(t('mock.post.replies')), reposts: Number(t('mock.post.reposts')) }))
const n = ref({ likes: 0, replies: 0, reposts: 0 })
const liked = ref(false)
watch(seen, () => {
  if (instant.value) return void ((n.value = { ...target.value }), (liked.value = true))
  const start = performance.now()
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / 1800)
    const e = 1 - (1 - p) ** 3
    n.value = { likes: Math.round(target.value.likes * e), replies: Math.round(target.value.replies * e), reposts: Math.round(target.value.reposts * e) }
    if (p > 0.4) liked.value = true
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
})
const text = computed(() => t('mock.post.text').split(/(@\w+|#\w+)/))
</script>

<template>
  <div ref="root" class="relative">
    <MockFrame>
      <div class="flex items-start gap-3">
        <Avatar :user="{ name: t('mock.people.ella') }" size="md" decorative />
        <div class="min-w-0 flex-1">
          <p><span class="font-bold">{{ t('mock.people.ella') }}</span> <span class="text-sm text-ink/65">· {{ t('mock.people.ellaRole') }} · {{ t('mock.post.time') }}</span></p>
          <p class="mt-1 text-lg">
            <template v-for="(p, i) in text" :key="i"><span v-if="/^[@#]/.test(p)" class="font-bold text-blue-fg">{{ p }}</span><template v-else>{{ p }}</template></template>
          </p>
          <div class="mt-3 grid grid-cols-3 gap-2 rounded-lg bg-background p-3 text-center text-3xl">
            <span>🎉</span><span>🏆</span><span>🥂</span>
          </div>
          <div class="mt-3 flex gap-5 text-sm font-bold text-ink/65">
            <span :class="['flex items-center gap-1.5', liked && 'text-red-fg']"><Heart class="size-5" :fill="liked ? 'currentColor' : 'none'" /> {{ n.likes }}</span>
            <span class="flex items-center gap-1.5"><MessageCircle class="size-5" /> {{ n.replies }}</span>
            <span class="flex items-center gap-1.5"><Repeat2 class="size-5" /> {{ n.reposts }}</span>
          </div>
        </div>
      </div>
    </MockFrame>
    <div v-if="seen && !instant" aria-hidden="true" class="pointer-events-none absolute bottom-8 left-14">
      <Heart v-for="i in 6" :key="i" class="hearts absolute size-6 fill-red-fg text-red-fg" :style="{ animationDelay: `${i * 180}ms`, left: `${(i % 3) * 14}px` }" />
    </div>
  </div>
</template>

<style scoped>
@keyframes rise {
  0% { opacity: 0; translate: 0 0; scale: 0.6; }
  20% { opacity: 1; }
  100% { opacity: 0; translate: 0 -140px; scale: 1.2; }
}
.hearts { opacity: 0; animation: rise 1.6s ease-out forwards; }
</style>
