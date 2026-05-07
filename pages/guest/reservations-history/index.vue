<template>
  <div class="min-h-screen bg-slate-100 text-ink pt-[clamp(112px,9vw,150px)] pb-[calc(var(--sec)*.6)] justify-center items-center">
    <div class="wrap lg:w-[90vw]">
      <h3 class="flex items-center gap-3 mb-5 text-ink text-[clamp(1.75rem,1.1rem+1.9vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1]">
        <Icon name="fa6-solid:clock-rotate-left" class="text-rose-600 text-[0.8em] shrink-0" aria-hidden="true" />
        Visited Places
      </h3>
      <div class="h-px bg-line mb-[clamp(28px,3.5vw,48px)]"></div>

      <!-- Display loading or error states -->
      <div v-if="loading" class="flex justify-center items-center">
        <Loader/>
      </div>

      <div v-else-if="error || bookings.length === 0"
        class="min-h-screen w-full flex flex-col justify-center items-center mt-[-150px]">
        <img src="/assets/noReservations.webp" alt="No Reservations" class="scale-[0.4]" />
        <p class="text-dim leading-relaxed text-[length:var(--fs-sm)] text-center mt-[-45px] md:mt-[-100px]">
          <Icon name="fa6-solid:suitcase-rolling" class="text-rose-600 text-[1.1em] align-[-0.15em] mr-1" aria-hidden="true" />
          You haven't visited any place, make a Booking <br />
          <NuxtLink to="/" class="text-rose-700 underline underline-offset-4 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">Start Exploring</NuxtLink>
        </p>
      </div>

      <!-- Show bookings -->
      <div v-else class="grid gap-[clamp(16px,1.6vw,28px)] mx-auto sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="booking in bookings" :key="booking._id" @click="goToListing(booking.listingId)"
          class="group overflow-hidden mx-auto w-full cursor-pointer bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] transition-[border-color,box-shadow] duration-300 hover:border-rose-200 hover:shadow-[0_2px_4px_#0000000a,0_14px_32px_-12px_#00000024]">
          <img :src="booking.listingImage || 'https://via.placeholder.com/300'" alt="Booking" loading="lazy"
            class="h-[220px] w-full object-cover bg-ph transition-[scale] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]" />
          <h2 class="font-medium text-ink px-5 pt-4 text-[1.0625rem]">
            {{ booking.listingSuburb.substring(0, 8) }}, {{ booking.listingCountry.substring(0, 8) }}
          </h2>
          <div class="h-px bg-line mx-5 mt-3"></div>
          <div class="px-5 pt-3 pb-5 flex flex-col">
            <div class="flex items-center gap-3 py-2 border-b border-line last:border-b-0 text-[length:var(--fs-sm)]">
              <!-- Using Font Awesome Icon with Nuxt Icon -->
              <Icon name="fa6-solid:arrow-right-to-bracket" class="text-dim text-[15px] w-5 shrink-0" aria-hidden="true" />
              <p class="text-dim">Check-In</p>
              <p class="ml-auto text-ink font-medium tabular-nums">{{ new Date(booking.checkIn).toDateString() }}</p>
            </div>
            <div class="flex items-center gap-3 py-2 border-b border-line last:border-b-0 text-[length:var(--fs-sm)]">
              <Icon name="fa6-solid:arrow-right-from-bracket" class="text-dim text-[15px] w-5 shrink-0" aria-hidden="true" />
              <p class="text-dim">Check-Out</p>
              <p class="ml-auto text-ink font-medium tabular-nums">{{ new Date(booking.checkOut).toDateString() }}</p>
            </div>
            <div class="flex items-center gap-3 py-2 border-b border-line last:border-b-0 text-[length:var(--fs-sm)]">
              <Icon name="fa6-solid:users" class="text-dim text-[15px] w-5 shrink-0" aria-hidden="true" />
              <p class="text-dim">Guests:</p>
              <p class="ml-auto text-ink font-medium tabular-nums">{{ booking.guests.adults + booking.guests.children +
                booking.guests.infants }}</p>
            </div>
            <div class="flex items-center gap-3 py-2 border-b border-line last:border-b-0 text-[length:var(--fs-sm)]">
              <Icon name="fa6-solid:receipt" class="text-dim text-[15px] w-5 shrink-0" aria-hidden="true" />
              <p class="text-dim">Total Bill:</p>
              <p class="ml-auto text-ink font-medium tabular-nums">{{ booking.totalAmount || '100' }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import Loader from '@/components/Loaders/Loader.vue';

export default {
  components: {
        Loader,
    },
  data() {
    return {
      bookings: [],
      error: '',
      loading: true,
      hydrated: false, // Track hydration state
    };
  },
  methods: {
    async fetchBookings() {
      try {
        const token = localStorage.getItem('token');
        if (!token) throw new Error("Authentication token not found.");

        const response = await axios.get(
          `${useRuntimeConfig().public.apiBase}/air-bnb/reservation/reservations-history`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        this.bookings = response.data.bookings || [];
      } catch (err) {
        this.error = 'Failed to fetch bookings. Please try again.';
        console.error('Error fetching bookings:', err.response?.data || err.message);
      } finally {
        this.loading = false;
      }
    },

    goToListing(listingId) {
      this.$router.push(`/listing/${listingId}`);
    },
  },
  async mounted() {
    this.hydrated = true; // Ensures client-side consistency
    await this.fetchBookings();
  }
};
</script>