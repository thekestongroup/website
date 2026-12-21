<script setup lang="ts">
// "Get started", with "Free to get started · or contact us instead" under
// it: on every page, more than once.
import { ArrowRight } from '@lucide/vue'
import { Button, Link } from '@thekestongroup/ui'
import { useI18n } from 'vue-i18n'
import { CONTACT, GET_STARTED } from '../lib/links'

const { t } = useI18n()
// noContact: on the Contact page itself.
withDefaults(defineProps<{ center?: boolean; size?: 'md' | 'lg'; noContact?: boolean }>(), { size: 'lg' })
</script>

<template>
  <div :class="['flex flex-col gap-3', center ? 'items-center text-center' : 'items-start']">
    <Button as="a" :href="GET_STARTED" variant="primary" :size="size">
      {{ t('site.getStarted') }} <ArrowRight aria-hidden="true" />
    </Button>
    <p class="text-sm text-ink/65">
      {{ t('site.free') }}<template v-if="!noContact">{{ ' · ' }}</template>
      <i18n-t v-if="!noContact" keypath="site.orContact" scope="global">
        <template #link><Link :href="CONTACT" :icon="false">{{ t('site.contactUsInstead') }}</Link></template>
      </i18n-t>
    </p>
  </div>
</template>
