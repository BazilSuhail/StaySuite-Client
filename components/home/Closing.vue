<template>
  <section class="closing wrap pt-[var(--sec)] pb-[clamp(40px,5vw,80px)] grid grid-cols-[1.5fr_1fr] items-start gap-[40px] mob:grid-cols-[1fr] mob:gap-[24px] lg:max-w-300 lg:mx-auto" aria-labelledby="closing-title">
    <h2 class="h2 closing-title max-w-[12ch]" id="closing-title" data-rise>Finding stays, the way it should feel</h2>
    <div class="closing-side grid justify-items-start gap-[22px] pt-[8px]">
      <p class="max-w-[32ch] text-[length:var(--fs-sm)]" data-rise>Clear listings, simple bookings and secure payments, all in one place.</p>
      <NuxtLink to="/authentication/signUp" class="btn btn-dark btn-sm" data-rise>List your property</NuxtLink>
      <NuxtLink to="/staysuite" class="btn btn-sm" data-rise>Explore stays</NuxtLink>
    </div>
  </section>
</template>
