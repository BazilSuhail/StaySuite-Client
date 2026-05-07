<template>
    <div class="wrap lg:w-[90vw] pt-[clamp(112px,9vw,150px)] pb-[calc(var(--sec)*.6)]">
      <h1 class="flex items-center justify-center gap-3 mb-[clamp(24px,3vw,40px)] text-ink text-[clamp(1.75rem,1.1rem+1.9vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1]">
        <Icon name="fa6-solid:flag-checkered" class="text-rose-600 text-[0.8em] shrink-0" aria-hidden="true" />
        Finalize Booking
      </h1>
      <div v-if="!booking" class="flex items-center justify-center gap-2 text-red-700">
        <Icon name="fa6-solid:circle-exclamation" class="text-[1em]" aria-hidden="true" />
        No booking data found.
      </div>
      <div v-else class="max-w-md lg:max-w-none lg:w-full mx-auto bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)]">
        <p class="text-dim leading-relaxed">Guest: {{ booking.userID || 'N/A' }}</p>
        <p class="text-dim leading-relaxed">Listing ID: {{ booking.listingId }}</p>
        <p class="text-dim leading-relaxed">Check-In: {{ formatDate(booking.checkIn) }}</p>
        <p class="text-dim leading-relaxed">Check-Out: {{ formatDate(booking.checkOut) }}</p>
        <p class="text-dim leading-relaxed">Guests: {{ booking.guests }}</p>
        <p class="text-dim leading-relaxed">Total Amount: ${{ booking.totalAmount }}</p>
        <button
          @click="finalizeBooking"
          class="btn bg-rose-600 text-white hover:bg-rose-700 w-full mt-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Finalize Booking
          <Icon name="fa6-solid:circle-check" class="text-[1em]" aria-hidden="true" />
        </button>
      </div>
    </div>
  </template>
  
  <script>
  import { useRoute, useRouter } from 'vue-router';
  import axios from 'axios';
  
  export default {
    setup() {
      const route = useRoute();
      const router = useRouter();
      let booking = null;
      try {
        booking = route.query.booking ? JSON.parse(route.query.booking) : null;
      } catch (e) {
        booking = null;
      }
  
      const formatDate = (date) => {
        return new Date(date).toDateString();
      };
  
      const finalizeBooking = async () => {
        try {
          const token = localStorage.getItem('token');
          await axios.post(
            `${useRuntimeConfig().public.apiBase}/air-bnb/reservation/finalize-booking`,
            { bookingId: booking._id },
            { headers: { Authorization: `Bearer ${token}` } }
          );
          alert('Booking finalized successfully!');
          router.push('/host-bookings');
        } catch (err) {
          console.error('Error finalizing booking:', err.response?.data || err.message);
          alert('Failed to finalize booking. Please try again.');
        }
      };
  
      return {
        booking,
        formatDate,
        finalizeBooking,
      };
    },
  };
  </script>
   