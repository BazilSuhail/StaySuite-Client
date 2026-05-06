<template>
  <PageShell eyebrow="Legal" title="Privacy" accent="Policy" :toc="toc"
    intro="At StaySuite, we value your trust and are committed to safeguarding your personal information. This page explains how we handle and protect your data.">
    <section v-for="s in sections" :id="slug(s.title)" :key="s.title" class="bg-white rounded-3xl p-6 md:p-8 shadow-sm mb-6">
      <h2 class="flex items-center gap-3 text-xl font-semibold text-gray-900 mb-3">
        <span class="flex items-center justify-center w-9 h-9 rounded-full bg-rose-50 text-rose-600">
          <Icon :name="s.icon" class="text-[18px]" />
        </span>
        {{ s.title }}
      </h2>
      <p class="text-gray-600 leading-relaxed">
        {{ s.body }}
      </p>
    </section>

    <section id="contact" class="bg-white rounded-3xl p-6 md:p-8 shadow-sm">
      <h2 class="flex items-center gap-3 text-xl font-semibold text-gray-900 mb-3">
        <span class="flex items-center justify-center w-9 h-9 rounded-full bg-rose-50 text-rose-600">
          <Icon name="fa6-solid:envelope" class="text-[16px]" />
        </span>
        Contact StaySuite
      </h2>
      <p class="text-gray-600 leading-relaxed">
        For any questions about our privacy practices, email
        <a href="mailto:privacy@staysuite.com" class="text-rose-600 underline">privacy@staysuite.com</a>.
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
    icon: 'fa6-solid:shield-halved',
    title: 'Data Protection Measures',
    body: 'StaySuite uses modern security protocols to prevent unauthorised access and protect your data. Our systems keep your information confidential while you use the platform.',
  },
  {
    icon: 'fa6-solid:lock',
    title: 'Secure Transactions',
    body: 'Transactions on StaySuite are encrypted, so your payment details stay safe. We do not store sensitive payment information.',
  },
  {
    icon: 'fa6-solid:circle-check',
    title: 'Regulatory Compliance',
    body: 'StaySuite follows applicable data protection laws, including GDPR and CCPA, and updates this policy as those rules change.',
  },
  {
    icon: 'fa6-solid:triangle-exclamation',
    title: 'Reporting Issues',
    body: 'If you suspect a data breach or see a security concern, contact us straight away and our team will look into it promptly.',
  },
];

const toc = [...sections.map((s) => ({ id: slug(s.title), title: s.title })), { id: 'contact', title: 'Contact StaySuite' }];

onMounted(() => {
  window.scrollTo(0, 0);
});
</script>
