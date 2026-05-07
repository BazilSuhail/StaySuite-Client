<template>
  <PageShell eyebrow="Legal" title="Terms &" accent="Conditions" :toc="toc"
    intro="These terms set out the rules for using StaySuite as a guest or a host. Please read them before you book or list a property.">
    <section v-for="s in sections" :id="slug(s.title)" :key="s.title" class="bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(24px,2.6vw,40px)] mb-5">
      <h2 class="flex items-center gap-3 text-[clamp(1.2rem,1rem+.6vw,1.5rem)] font-medium tracking-[-0.02em] text-ink mb-4">
        <span class="flex items-center justify-center size-10 rounded-full bg-rose-50 text-rose-700 border border-rose-100">
          <Icon :name="s.icon" class="text-[18px]" />
        </span>
        {{ s.title }}
      </h2>
      <p class="text-dim leading-relaxed">{{ s.body }}</p>
    </section>

    <section id="questions" class="bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(24px,2.6vw,40px)]">
      <h2 class="flex items-center gap-3 text-[clamp(1.2rem,1rem+.6vw,1.5rem)] font-medium tracking-[-0.02em] text-ink mb-4">
        <span class="flex items-center justify-center size-10 rounded-full bg-rose-50 text-rose-700 border border-rose-100">
          <Icon name="fa6-solid:envelope" class="text-[16px]" />
        </span>
        Questions
      </h2>
      <p class="text-dim leading-relaxed">
        If you have questions about these terms, email
        <a href="mailto:support@staysuite.com" class="text-rose-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">support@staysuite.com</a>.
      </p>
    </section>
  </PageShell>
</template>

<script setup>
import { onMounted } from 'vue';
import PageShell from '~/components/PageShell.vue';

const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const sections = [
  {
    icon: 'fa6-solid:file-signature',
    title: 'Acceptance of Terms',
    body: 'By creating an account or using StaySuite, you agree to these terms. If you do not agree, please do not use the platform.',
  },
  {
    icon: 'fa6-solid:user',
    title: 'Accounts',
    body: 'You are responsible for keeping your login details safe and for all activity under your account. Give accurate information when you sign up.',
  },
  {
    icon: 'fa6-solid:calendar-check',
    title: 'Bookings and Payments',
    body: 'A booking is confirmed once payment is processed. The total shown at checkout includes the nightly price and any fees we display before you pay.',
  },
  {
    icon: 'fa6-solid:rotate-left',
    title: 'Cancellations',
    body: 'Each listing sets its own cancellation policy, shown before you book. Cancellations follow the policy that applies to that stay.',
  },
  {
    icon: 'fa6-solid:house',
    title: 'Host Responsibilities',
    body: 'Hosts must provide accurate listings, keep calendars up to date and honour confirmed bookings. Listings must comply with local laws.',
  },
  {
    icon: 'fa6-solid:key',
    title: 'Guest Responsibilities',
    body: 'Guests must respect the property, follow house rules and leave it as they found it. Reviews must be honest and fair.',
  },
  {
    icon: 'fa6-solid:scale-balanced',
    title: 'Limitation of Liability',
    body: 'StaySuite connects guests and hosts but is not the owner of any listing. To the extent the law allows, our liability is limited to the fees you paid to us.',
  },
  {
    icon: 'fa6-solid:pen-to-square',
    title: 'Changes to These Terms',
    body: 'We may update these terms from time to time. Continued use of StaySuite after a change means you accept the updated terms.',
  },
];

const toc = [...sections.map((s) => ({ id: slug(s.title), title: s.title })), { id: 'questions', title: 'Questions' }];

onMounted(() => {
  window.scrollTo(0, 0);
});
</script>
