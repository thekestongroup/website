<script setup lang="ts">
// On a product's page: the other products, linked (for people, and so search
// engines find each page from the others).
import { ArrowRight } from '@lucide/vue'
import { Card, PageSection } from '@thekestongroup/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { products } from '../lib/links'
import { vReveal } from '../lib/motion'

const props = defineProps<{ app: string }>()
const { t } = useI18n()
const others = computed(() => products.filter((p) => p.key !== props.app))
</script>

<template>
  <PageSection :title="t('site.worksWith')" padding="lg" width="wide">
    <ul class="grid gap-4 sm:grid-cols-2">
      <li v-for="(p, i) in others" :key="p.key" v-reveal="i">
        <a :href="p.href" :data-for="p.key" class="app-card group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-focus">
          <Card class="h-full">
            <div class="flex h-full items-start gap-4">
              <img :src="`/apps/${p.key}.svg`" alt="" class="size-12 shrink-0 rounded-xl" />
              <div class="flex flex-col gap-1">
                <h3 class="app-card-name text-xl font-bold">{{ t(`home.products.${p.key}.name`) }}</h3>
                <p class="text-ink/65">{{ t(`home.products.${p.key}.text`) }}</p>
                <p class="app-card-name mt-2 flex items-center gap-1 font-bold">{{ t('home.products.more') }} <ArrowRight class="size-4 transition group-hover:translate-x-1.5" aria-hidden="true" /></p>
              </div>
            </div>
          </Card>
        </a>
      </li>
    </ul>
  </PageSection>
</template>
