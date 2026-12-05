<script setup lang="ts">
import { Link, PageSection, Prose } from '@thekestongroup/ui'
</script>

<template>
  <PageSection width="narrow" as="div">
    <Prose>
      <h1>Help &amp; support</h1>
      <p>Contact us and we will get back to you.</p>
      <div>
      <div><h2>Email us</h2><p><Link href="mailto:support@thekestongroup.com">support@thekestongroup.com</Link></p></div>
      <div><h2>Phone us</h2><p><Link href="tel:+441243767070">01243 767070</Link></p></div>
      </div>
      <p>If something looks broken, check our <Link href="https://status.keston.co">service status</Link> first.</p>
    </Prose>
  </PageSection>
</template>
