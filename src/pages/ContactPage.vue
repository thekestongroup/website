<script setup lang="ts">
// Contact: email and phone.
import { Mail, Phone } from '@lucide/vue'
import { Card, Link, PageHero, PageSection } from '@thekestongroup/ui'
import { useI18n } from 'vue-i18n'
import GetStarted from '../components/GetStarted.vue'

const { t } = useI18n()
</script>

<template>
  <PageHero :title="t('contact.hero.title')" :description="t('contact.hero.description')" :ui="{ title: 'text-5xl sm:text-6xl' }" />
  <PageSection padding="lg" width="narrow" background="surface">
    <div class="grid gap-4 sm:grid-cols-2">
      <Card>
        <div class="flex flex-col gap-2">
          <Mail class="size-8 text-accent-fg" aria-hidden="true" />
          <h2 class="text-xl font-bold">{{ t('contact.email') }}</h2>
          <Link href="mailto:support@thekestongroup.com">support@thekestongroup.com</Link>
        </div>
      </Card>
      <Card>
        <div class="flex flex-col gap-2">
          <Phone class="size-8 text-accent-fg" aria-hidden="true" />
          <h2 class="text-xl font-bold">{{ t('contact.phone') }}</h2>
          <Link href="tel:+441243767070">01243 767070</Link>
        </div>
      </Card>
    </div>
    <p class="mt-6 text-ink/65">
      <i18n-t keypath="contact.statusLine" scope="global">
        <template #link><Link href="https://status.keston.co">{{ t('contact.status') }}</Link></template>
      </i18n-t>
    </p>
  </PageSection>
  <PageSection padding="lg" align="center" :title="t('site.cta.title')" :description="t('site.cta.description')">
    <div class="flex justify-center"><GetStarted center no-contact /></div>
  </PageSection>
</template>
