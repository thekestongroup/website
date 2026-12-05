<script setup lang="ts">
import { Button, PageHero, PageSection, Prose } from '@thekestongroup/ui'
// Wording is a first draft: replace with the real marketing copy.
</script>

<template>
  <PageHero
    title="Keston ID"
    description="One secure account for every Keston app. Sign in once, and your organisation decides who can use what."
  >
    <template #actions>
      <Button as="a" href="https://id.keston.co" variant="primary" size="lg">Sign in</Button>
    </template>
  </PageHero>
  <PageSection title="Why Keston ID" padding="lg" background="surface" width="narrow">
    <Prose>
      <ul>
        <li>One sign-in for all Keston apps.</li>
        <li>Managed by your organisation, so access follows the people who need it.</li>
        <li>Built on open standards (OpenID Connect and OAuth 2.0).</li>
      </ul>
    </Prose>
  </PageSection>
</template>
