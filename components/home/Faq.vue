<template>
  <section class="faq wrap pt-[calc(var(--sec)_*_.5)] pb-[var(--sec)] grid grid-cols-[1fr_1.45fr] items-start gap-[clamp(32px,5vw,96px)] mob:grid-cols-[1fr] lg:max-w-300 lg:mx-auto" id="faq" aria-labelledby="faq-title">
    <div class="faq-intro grid justify-items-start gap-[18px] sticky top-[40px] mob:static">
      <h2 class="h2" id="faq-title" data-rise>Questions, answered</h2>
      <p class="max-w-[30ch] text-dim" data-rise>Can't find your answer? Send us a question and our team will reply within one working day.</p>
      <a class="btn btn-dark btn-sm" href="#contact" data-rise>Ask a question</a>
    </div>
    <div class="faq-list border-t border-line" data-rise>
      <details
        v-for="(item, i) in items"
        :key="item.q"
        class="qa border-b border-line"
        name="faq"
        :open="i === 0"
      >
        <summary class="group flex justify-between items-center gap-[24px] py-[24px] cursor-pointer tracking-[-.02em] text-[clamp(1.1rem,1rem_+_.4vw,1.4rem)] font-medium [list-style:none] [&::-webkit-details-marker]:hidden focus-visible:[outline-offset:4px]">
          <span>{{ item.q }}</span>
          <span class="qa-icon grid place-items-center flex-none w-[40px] h-[40px] rounded-[50%] bg-grey-soft [transition:rotate_.4s_var(--ease),background-color_.25s] group-hover:bg-lime [details[open]_&]:bg-lime [details[open]_&]:[rotate:45deg]" aria-hidden="true"><DrbIcon id="i-plus" :size="18" /></span>
        </summary>
        <div class="qa-a max-w-[62ch] text-dim pt-0 pr-[64px] pb-[26px] pl-0 mob:pr-0"><p>{{ item.a }}</p></div>
      </details>
    </div>
  </section>
</template>

<script setup>
import DrbIcon from './DrbIcon.vue'

const items = [
  {
    q: 'How does booking work?',
    a: 'Choose your dates and guests, then book instantly or send a request if the host requires approval. A confirmation email with check-in details follows.',
  },
  {
    q: 'What is the cancellation policy?',
    a: 'Each listing shows its cancellation terms before you book. Flexible stays can be cancelled for a full refund up to 24 hours before check-in.',
  },
  {
    q: 'How do I pay?',
    a: 'Pay securely by card at checkout. The total, including fees and taxes, is shown before you confirm.',
  },
  {
    q: 'How do I become a host?',
    a: 'Create an account, choose Host and list your property with photos, pricing and house rules. Our team reviews each listing before it goes live.',
  },
  {
    q: 'How do you keep guests and hosts safe?',
    a: 'Hosts verify their identity, and reviews from past guests appear on every listing. Messages stay on StaySuite so both sides keep a record.',
  },
  {
    q: 'Can I change my dates?',
    a: 'Yes. Send the host a date-change request from your trip page. Once they accept, the new dates and any price difference are updated on your booking.',
  },
]
</script>
