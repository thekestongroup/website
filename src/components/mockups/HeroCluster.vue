<script setup lang="ts">
// The home page's floating cards (like Badgey's badges): a sign-in, a chat,
// a setting and a shout-out, drifting around "everything connected".
import { CircleCheck, Heart, KeyRound } from '@lucide/vue'
import { Avatar, Badge, Button } from '@thekestongroup/ui'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <div aria-hidden="true" inert class="relative mx-auto h-[26rem] w-full max-w-xl select-none sm:h-[30rem]">
    <!-- Sign in (Keston ID) -->
    <div class="para [--speed:9rem] float absolute top-[2%] left-[2%] w-60 rounded-2xl border border-ink/10 bg-surface p-4 shadow-xl sm:w-64">
      <p class="font-bold">{{ t('mock.signIn.title') }}</p>
      <p class="mt-1 truncate rounded-md border border-ink/15 bg-background px-3 py-1.5 text-sm text-ink/65">{{ t('mock.signIn.email') }}</p>
      <Button variant="primary" size="sm" class="mt-3 w-full" tabindex="-1"><KeyRound /> {{ t('mock.signIn.passkey') }}</Button>
    </div>
    <!-- Chat (Keston Social) -->
    <div class="para [--speed:4rem] float-slow absolute top-[30%] right-[0%] w-56 rounded-2xl border border-ink/10 bg-surface p-4 shadow-xl [animation-delay:-3s] sm:w-64">
      <p class="text-sm font-bold text-ink/65">{{ t('mock.chat.channel') }}</p>
      <div class="mt-2 flex items-start gap-2">
        <Avatar :user="{ name: t('mock.people.priya') }" size="xs" decorative />
        <p class="rounded-lg rounded-tl-none bg-background px-3 py-1.5 text-sm">{{ t('mock.chat.messages[0].text') }}</p>
      </div>
      <div class="mt-2 flex items-start gap-2">
        <Avatar :user="{ name: t('mock.people.sam') }" size="xs" decorative />
        <p class="rounded-lg rounded-tl-none bg-background px-3 py-1.5 text-sm">{{ t('mock.chat.messages[2].text') }}</p>
      </div>
    </div>
    <!-- Setting (Keston Admin) -->
    <div class="para [--speed:12rem] float absolute bottom-[6%] left-[0%] w-60 rounded-2xl border border-ink/10 bg-surface p-4 shadow-xl [animation-delay:-1.5s] sm:w-64">
      <p class="text-sm font-bold">{{ t('mock.admin.setting') }}</p>
      <p class="mt-1 text-2xl font-bold">{{ t('mock.admin.to') }}</p>
      <Badge color="green" class="mt-2"><template #leading><CircleCheck class="size-3.5" /></template>{{ t('mock.admin.updated') }}</Badge>
    </div>
    <!-- Shout-out (Keston Social) -->
    <div class="para [--speed:6rem] float-slow absolute right-[2%] -bottom-[4%] w-56 rounded-2xl border border-ink/10 bg-surface p-4 shadow-xl [animation-delay:-5s] sm:w-64">
      <div class="flex items-center gap-2">
        <Avatar :user="{ name: t('mock.people.ella') }" size="xs" decorative />
        <p class="text-sm font-bold">{{ t('mock.people.ella') }}</p>
      </div>
      <p class="mt-2 text-sm">🎉 {{ t('mock.people.priya') }} 🏆</p>
      <p class="mt-2 flex items-center gap-1.5 text-sm font-bold text-red-fg"><Heart class="size-4 fill-current" /> {{ t('mock.post.likes') }}</p>
    </div>
    <!-- Keston, in the middle -->
    <div class="spin-in absolute top-1/2 left-1/2 flex size-20 -translate-1/2 items-center justify-center rounded-3xl bg-accent shadow-2xl sm:size-24">
      <img src="/favicon.svg" alt="" class="size-12 rounded-xl bg-white p-1.5 sm:size-14" />
    </div>
  </div>
</template>
