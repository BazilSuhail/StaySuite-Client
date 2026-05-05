<template>
  <section class="stories wrap pt-[var(--sec)] pb-[calc(var(--sec)_*_.5)] lg:max-w-300 lg:mx-auto" id="stories" aria-labelledby="stories-title">
    <div class="stories-head flex flex-wrap justify-between items-end gap-[16px_24px]">
      <h2 class="h2" id="stories-title" data-rise>What guests say</h2>
      <p class="flex items-center gap-[8px] text-[length:var(--fs-sm)]" data-rise><DrbIcon id="i-star" :size="16" /> Trusted by guests and hosts worldwide</p>
    </div>
    <div class="stories-grid grid grid-cols-[repeat(3,1fr)] items-start gap-[12px] mt-[clamp(40px,5vw,72px)] mob:grid-cols-[1fr] tabw:grid-cols-[1fr_1fr]">
      <div class="stories-col grid gap-[12px] tabw:contents" data-col="0">
        <figure class="quote grid gap-[20px] m-0 p-[clamp(22px,2.2vw,32px)] rounded-[var(--r-md)] border border-line bg-card">
          <blockquote class="tracking-[-.01em] m-0 text-[clamp(1.05rem,.95rem_+_.35vw,1.25rem)] leading-[1.45]"><p>{{ reviews[0].text }}</p></blockquote>
          <figcaption class="flex items-center gap-[12px] phone:flex-wrap"><span class="initials grid place-items-center flex-none w-[44px] h-[44px] rounded-[50%] bg-lime text-ink text-[length:.8125rem] font-semibold" aria-hidden="true">{{ reviews[0].initials }}</span><span class="quote-who grid leading-[1.3]"><strong class="font-medium">{{ reviews[0].name }}</strong><small class="text-dim text-[length:.8125rem]">{{ reviews[0].role }}</small></span></figcaption>
        </figure>
        <figure class="quote grid gap-[20px] m-0 p-[clamp(22px,2.2vw,32px)] rounded-[var(--r-md)] border border-transparent bg-lime-soft">
          <blockquote class="tracking-[-.01em] m-0 text-[clamp(1.05rem,.95rem_+_.35vw,1.25rem)] leading-[1.45]"><p>{{ reviews[1].text }}</p></blockquote>
          <figcaption class="flex items-center gap-[12px] phone:flex-wrap"><span class="initials grid place-items-center flex-none w-[44px] h-[44px] rounded-[50%] bg-lime text-ink text-[length:.8125rem] font-semibold" aria-hidden="true">{{ reviews[1].initials }}</span><span class="quote-who grid leading-[1.3]"><strong class="font-medium">{{ reviews[1].name }}</strong><small class="text-dim text-[length:.8125rem]">{{ reviews[1].role }}</small></span></figcaption>
        </figure>
      </div>
      <div class="stories-col grid gap-[12px] mt-[clamp(40px,6vw,110px)] mob:mt-0 tabw:contents" data-col="1">
        <figure class="quote grid gap-[20px] m-0 p-[clamp(22px,2.2vw,32px)] rounded-[var(--r-md)] border border-transparent bg-dark text-on-dark">
          <blockquote class="tracking-[-.01em] m-0 text-[clamp(1.05rem,.95rem_+_.35vw,1.25rem)] leading-[1.45]"><p>{{ reviews[2].text }}</p></blockquote>
          <figcaption class="flex items-center gap-[12px] phone:flex-wrap"><span class="initials grid place-items-center flex-none w-[44px] h-[44px] rounded-[50%] bg-lime text-ink text-[length:.8125rem] font-semibold" aria-hidden="true">{{ reviews[2].initials }}</span><span class="quote-who grid leading-[1.3]"><strong class="font-medium">{{ reviews[2].name }}</strong><small class="text-on-dark-dim text-[length:.8125rem]">{{ reviews[2].role }}</small></span></figcaption>
        </figure>
        <figure class="quote grid gap-[20px] m-0 p-[clamp(22px,2.2vw,32px)] rounded-[var(--r-md)] border border-line bg-card">
          <blockquote class="tracking-[-.01em] m-0 text-[clamp(1.05rem,.95rem_+_.35vw,1.25rem)] leading-[1.45]"><p>{{ reviews[3].text }}</p></blockquote>
          <figcaption class="flex items-center gap-[12px] phone:flex-wrap"><span class="initials grid place-items-center flex-none w-[44px] h-[44px] rounded-[50%] bg-lime text-ink text-[length:.8125rem] font-semibold" aria-hidden="true">{{ reviews[3].initials }}</span><span class="quote-who grid leading-[1.3]"><strong class="font-medium">{{ reviews[3].name }}</strong><small class="text-dim text-[length:.8125rem]">{{ reviews[3].role }}</small></span></figcaption>
        </figure>
      </div>
      <div class="stories-col grid gap-[12px] tabw:contents" data-col="2">
        <figure class="quote grid gap-[20px] m-0 p-[clamp(22px,2.2vw,32px)] rounded-[var(--r-md)] border border-line bg-card">
          <blockquote class="tracking-[-.01em] m-0 text-[clamp(1.05rem,.95rem_+_.35vw,1.25rem)] leading-[1.45]"><p>{{ reviews[4].text }}</p></blockquote>
          <figcaption class="flex items-center gap-[12px] phone:flex-wrap"><span class="initials grid place-items-center flex-none w-[44px] h-[44px] rounded-[50%] bg-lime text-ink text-[length:.8125rem] font-semibold" aria-hidden="true">{{ reviews[4].initials }}</span><span class="quote-who grid leading-[1.3]"><strong class="font-medium">{{ reviews[4].name }}</strong><small class="text-dim text-[length:.8125rem]">{{ reviews[4].role }}</small></span></figcaption>
        </figure>
        <figure class="quote grid gap-[20px] m-0 p-[clamp(22px,2.2vw,32px)] rounded-[var(--r-md)] border border-line bg-card">
          <blockquote class="tracking-[-.01em] m-0 text-[clamp(1.05rem,.95rem_+_.35vw,1.25rem)] leading-[1.45]"><p>{{ reviews[5].text }}</p></blockquote>
          <figcaption class="flex items-center gap-[12px] phone:flex-wrap"><span class="initials grid place-items-center flex-none w-[44px] h-[44px] rounded-[50%] bg-lime text-ink text-[length:.8125rem] font-semibold" aria-hidden="true">{{ reviews[5].initials }}</span><span class="quote-who grid leading-[1.3]"><strong class="font-medium">{{ reviews[5].name }}</strong><small class="text-dim text-[length:.8125rem]">{{ reviews[5].role }}</small></span></figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup>
import DrbIcon from './DrbIcon.vue'

const reviews = [
  { text: "The best platform I've used for booking accommodations. Clean interface, responsive support, and incredible properties!", name: 'Sarah Johnson', role: 'New York, USA', initials: 'SJ' },
  { text: 'Hosting my apartment has been amazing! StaySuite makes property management so easy with their intuitive tools.', name: 'Marco Rodriguez', role: 'Barcelona, Spain', initials: 'MR' },
  { text: 'Found the most beautiful beachfront villa for our family vacation. Exceptional service from booking to checkout!', name: 'Emma Wilson', role: 'Sydney, Australia', initials: 'EW' },
  { text: "Love the verification system here. It gives me confidence that I'm booking from legitimate hosts with great reviews.", name: 'Yuki Tanaka', role: 'Tokyo, Japan', initials: 'YT' },
  { text: 'As a host, the support team has been incredibly helpful. My bookings increased significantly since I joined StaySuite.', name: 'David Chen', role: 'Vancouver, Canada', initials: 'DC' },
  { text: "Fantastic platform! I've traveled to 5 countries using StaySuite and never had a bad experience. Highly recommend!", name: 'Isabella Martinez', role: 'Miami, USA', initials: 'IM' },
]
</script>
