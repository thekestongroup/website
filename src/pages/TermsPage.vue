<script setup lang="ts">
import { Link, PageSection, Prose } from '@thekestongroup/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm, rt } = useI18n()
const social = computed(() => (tm('legal.socialTerms.items') as unknown[]).map((i) => rt(i as never)))
</script>

<template>
  <PageSection width="narrow" as="div">
    <Prose>
      <h1>Terms &amp; Conditions</h1>
      <p>{{ t('legal.updated') }}</p>
      <p>These terms apply to your use of the apps and websites run by The Keston Group (“Keston”, “we”), including Keston ID, Keston Admin, Keston Social and Keston Utilities. By using them you agree to these terms. <strong>Where your organisation has an agreement with us, that agreement applies first</strong>, and these terms apply to anything it does not cover. If you accept these terms on behalf of an organisation, you confirm you may bind it.</p>
      <h2>Organisation accounts</h2>
      <p>An organisation account is managed by the organisation’s administrators, who can create, change, suspend and remove its members’ accounts and see their activity in the account. If you use an account provided by an organisation, the organisation’s rules also apply to you, and it may end your access.</p>
      <h2>Your account</h2>
      <p>Keep your sign-in details and any codes secure, give us accurate information, and tell us at once if you think someone else has used your account. You are responsible for activity under your account.</p>
      <h2>Acceptable use</h2>
      <ul>
      <li>Do not break the law, or use our services to harm, harass or deceive others.</li>
      <li>Do not try to gain access to accounts or data that are not yours, or disrupt, probe or overload our services.</li>
      <li>Do not copy, resell or reverse engineer our services except where the law allows.</li>
      </ul>
      <p>We may suspend or close an account that breaks these terms or puts others at risk.</p>
      <h2>{{ t('legal.socialTerms.title') }}</h2>
      <ul>
      <li v-for="(s, i) in social" :key="i">{{ s }}</li>
      </ul>
      <h2>Keston Utilities</h2>
      <p>The tools at utilities.keston.co are provided free and “as is”. They run in your browser on your own data. Check their output before relying on it (for example printed codes, generated passwords or edited PDFs) and keep your own backups.</p>
      <h2>Availability</h2>
      <p>We work to keep our services running, but cannot promise they will always be available or error-free. See <Link href="https://status.keston.co">status.keston.co</Link> for current service status. We may change or withdraw features, and will give reasonable notice of significant changes where we can.</p>
      <h2>Our responsibility</h2>
      <p>Nothing in these terms limits liability that cannot be limited by law, including for death or personal injury caused by negligence, or for fraud. Subject to that, we are not liable for indirect or consequential loss, or loss of data, profit or business, and our total liability for anything arising from your use of a free service is limited to £100.</p>
      <h2>Privacy</h2>
      <p>Our <Link href="/privacy/">Privacy Policy</Link> explains how we handle personal information.</p>
      <h2>Changes and governing law</h2>
      <p>We may update these terms and will change the date above; continuing to use our services means you accept the update. These terms are governed by the law of England and Wales, and its courts have jurisdiction.</p>
      <h2>Contact</h2>
      <p>Email <Link href="mailto:support@thekestongroup.com">support@thekestongroup.com</Link> or phone 01243 767070.</p>
    </Prose>
  </PageSection>
</template>
