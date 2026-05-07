<template>
  <PageShell eyebrow="Help" title="Frequently Asked" accent="Questions" :toc="toc"
    intro="Quick answers to the most common questions about booking, hosting and your account.">
    <div class="space-y-3">
      <details v-for="item in faqs" :id="slug(item.q)" :key="item.q" class="group bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,28px)]">
        <summary class="flex items-center justify-between gap-4 min-h-11 rounded-[12px] cursor-pointer list-none font-medium text-ink text-[length:var(--fs-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
          <span class="flex items-center gap-3">
            <Icon :name="item.icon" class="text-rose-600 text-[18px]" />
            {{ item.q }}
          </span>
          <Icon name="fa6-solid:chevron-down" class="text-dim text-[14px] transition-transform duration-200 group-open:rotate-180" />
        </summary>
        <p class="mt-3 pl-[30px] text-dim leading-relaxed">{{ item.a }}</p>
      </details>
    </div>
  </PageShell>
</template>

<script setup>
import { onMounted } from 'vue';
import PageShell from '~/components/PageShell.vue';

const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const faqs = [
  {
    icon: 'fa6-solid:magnifying-glass',
    q: 'How do I book a stay?',
    a: 'Search by location or property type, open a listing, choose your dates and guests, then follow the checkout steps.',
  },
  {
    icon: 'fa6-solid:house',
    q: 'How do I list my property?',
    a: 'Sign up as a host, open Add Listing from the menu, and fill in the details, photos and pricing. Your listing goes live once it is submitted.',
  },
  {
    icon: 'fa6-solid:receipt',
    q: 'What fees will I pay?',
    a: 'The total at checkout shows the nightly price and any fees before you pay, so there are no surprises.',
  },
  {
    icon: 'fa6-solid:rotate-left',
    q: 'How do I cancel a booking?',
    a: 'Open Reserved Bookings and choose cancel. The refund depends on the cancellation policy shown on the listing.',
  },
  {
    icon: 'fa6-solid:lock',
    q: 'Is my payment secure?',
    a: 'Yes. Payments are encrypted and we do not store your sensitive payment details. See the Privacy Policy for more.',
  },
  {
    icon: 'fa6-solid:key',
    q: 'I forgot my password. What now?',
    a: 'Use the sign-in page to request a reset. If you still cannot get in, contact support and we will help.',
  },
];

const toc = faqs.map((f) => ({ id: slug(f.q), title: f.q }));

onMounted(() => {
  window.scrollTo(0, 0);
});
</script>
