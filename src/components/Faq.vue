<script setup lang="ts">
// "Good to know": questions and answers at the end of a page. Also given to
// search engines as an FAQ (they can show the answers in results).
import { Collapsible, PageSection } from '@thekestongroup/ui'
import { computed, h } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm, rt } = useI18n()
const props = defineProps<{ keyPath: string }>()
const items = computed(() => (tm(props.keyPath) as { q: unknown; a: unknown }[]).map((i) => ({ q: rt(i.q as never), a: rt(i.a as never) })))
const data = computed(() =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.value.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  }).replace(/</g, '\\u003c'),
)
const StructuredData = () => h('script', { type: 'application/ld+json', innerHTML: data.value })
</script>

<template>
  <PageSection :title="t('site.faq')" padding="lg" width="narrow" background="surface">
    <div class="flex flex-col">
      <Collapsible v-for="(i, n) in items" :key="n" :title="i.q" divided>
        <p class="text-ink/65">{{ i.a }}</p>
      </Collapsible>
    </div>
    <StructuredData />
  </PageSection>
</template>
