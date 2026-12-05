<script setup lang="ts">
import { Card, Link, PageHero, PageSection } from '@thekestongroup/ui'

// Wording is a first draft: replace with the real descriptions.
const products = [
  { name: 'Keston ID', text: 'One secure account for every Keston app.', href: '/id/', external: false },
  { name: 'Keston Admin', text: 'Manage your organisation, its people and their access.', href: 'https://admin.keston.co', external: true },
  { name: 'Keston Utilities', text: 'Small, private tools that run on your own device.', href: 'https://utilities.keston.co', external: true }
]
</script>

<template>
  <PageHero title="The Keston Group" description="Software for organisations." />
  <PageSection title="Our products" padding="lg" background="surface">
    <ul class="grid gap-6 sm:grid-cols-3">
      <li v-for="p in products" :key="p.name">
        <Card :title="p.name" :heading-level="3" class="h-full">
          <p class="text-sm text-ink/65">{{ p.text }}</p>
          <template #footer>
            <Link :href="p.href" :new-tab="p.external">{{ p.external ? 'Open' : 'Find out more' }}</Link>
          </template>
        </Card>
      </li>
    </ul>
  </PageSection>
</template>
