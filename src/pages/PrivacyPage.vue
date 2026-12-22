<script setup lang="ts">
import { Link, PageSection, Prose } from '@thekestongroup/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm, rt } = useI18n()
const social = computed(() => (tm('legal.socialPrivacy.items') as unknown[]).map((i) => rt(i as never)))
</script>

<template>
  <PageSection width="narrow" as="div">
    <Prose>
      <h1>Privacy Policy</h1>
      <p>{{ t('legal.updated') }}</p>
      <p>This policy explains what personal information The Keston Group (“Keston”, “we”) collects when you use our apps and websites, why, and your rights. If you have a question, email <Link href="mailto:support@thekestongroup.com">support@thekestongroup.com</Link>.</p>
      <h2>Organisations and individuals</h2>
      <p><strong>If you use Keston through an organisation</strong> (for example an account created or managed by your employer, college or another organisation), that organisation decides what information is held about you and why. It is the controller of that information and Keston is its processor, acting on its written instructions under our agreement with it. Contact your organisation first about your information; we will help it respond. Your organisation’s administrators can see and manage the information in its accounts.</p>
      <p><strong>If you use Keston as an individual</strong>, Keston is the controller of your account information.</p>
      <h2>What we collect</h2>
      <ul>
      <li><strong>Account information:</strong> your name, email address, and sign-in details (passwords are stored only as secure hashes, never in plain text).</li>
      <li><strong>Organisation information:</strong> the organisation you belong to and your role or permissions.</li>
      <li><strong>{{ t('legal.socialPrivacy.collectLabel') }}</strong> {{ t('legal.socialPrivacy.collect') }}</li>
      <li><strong>Security and service records:</strong> sign-in and activity logs (for example time, IP address and browser type) used to keep accounts safe, investigate problems and keep the service running.</li>
      <li><strong>Messages to us:</strong> anything you send when you contact support.</li>
      </ul>
      <h2>{{ t('legal.socialPrivacy.title') }}</h2>
      <ul>
      <li v-for="(s, i) in social" :key="i">{{ s }}</li>
      </ul>
      <h2>Keston Utilities</h2>
      <p>The tools at utilities.keston.co run entirely in your browser. The files, text and passwords you use never leave your device and we do not receive them. If you choose to save default options, they are stored in a cookie on your device.</p>
      <h2>Why we use it</h2>
      <ul>
      <li>To provide and secure your account and the services you use (performance of our contract with you or your organisation).</li>
      <li>To protect against misuse and fix faults (our legitimate interest in running a safe, reliable service).</li>
      <li>To meet legal obligations, and to reply to you when you contact us.</li>
      </ul>
      <h2>Cookies</h2>
      <p>We use only cookies that are needed to keep you signed in and secure, and to remember settings you ask us to save. We do not use advertising or tracking cookies.</p>
      <h2>Who we share it with</h2>
      <p>We do not sell personal information. We use service providers (for example hosting and email delivery) who process it only on our instructions. We may disclose information where the law requires it.</p>
      <h2>How long we keep it</h2>
      <p>We keep account information while your account is active, and security logs only as long as needed for security and troubleshooting. Organisations can ask us to delete their users’ information.</p>
      <h2>Your rights</h2>
      <p>Under UK data protection law you can ask to see, correct, delete or restrict the use of your information, object to its use, and ask for a copy in a portable format. Email us to do any of these. If you are unhappy with how we handle your information you can complain to the Information Commissioner’s Office at <Link href="https://ico.org.uk">ico.org.uk</Link>.</p>
      <h2>Changes</h2>
      <p>We will update this page when our practices change and change the date above.</p>
    </Prose>
  </PageSection>
</template>
