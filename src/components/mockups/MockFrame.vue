<script setup lang="ts">
// A little app window for a mockup. Pictures only: screen readers skip it
// (the words beside it say what it shows) and nothing in it can be pressed.
defineProps<{ title?: string }>()
</script>

<template>
  <div aria-hidden="true" inert class="overflow-hidden rounded-xl border border-ink/15 bg-surface shadow-xl select-none">
    <div class="flex items-center gap-2 border-b border-ink/10 px-4 py-2.5">
      <span class="size-2.5 rounded-full bg-ink/15" /><span class="size-2.5 rounded-full bg-ink/15" /><span class="size-2.5 rounded-full bg-ink/15" />
      <span v-if="title" class="ml-2 truncate text-sm font-bold text-ink/65">{{ title }}</span>
    </div>
    <div class="p-4 sm:p-5">
      <slot />
    </div>
  </div>
</template>
