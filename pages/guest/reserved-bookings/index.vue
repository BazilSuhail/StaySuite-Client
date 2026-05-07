<template>
  <div class="min-h-screen bg-slate-100 text-ink pt-[clamp(112px,9vw,150px)] pb-[calc(var(--sec)*.6)]">
    <div class="wrap lg:w-[90vw]">
      <!-- Header Section -->
      <div class="mb-[clamp(28px,3.5vw,48px)]">
        <div class="flex items-center gap-3 mb-3">
          <div class="grid place-items-center size-9 rounded-full bg-rose-50 text-rose-600 border border-rose-100">
            <Icon name="fa6-solid:bookmark" class="text-[16px]" aria-hidden="true" />
          </div>
          <h1 class="flex items-center gap-3 text-ink text-[clamp(1.75rem,1.1rem+1.9vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1]">
            <Icon name="fa6-solid:bookmark" class="text-rose-600 text-[0.8em] shrink-0" aria-hidden="true" />
            My Reserved Bookings
          </h1>
        </div>
        <p class="mt-3 max-w-[60ch] text-dim text-[length:var(--fs-sm)] leading-relaxed">{{ bookings.length }} active reservations</p>
        <div class="h-px bg-line mt-5"></div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center min-h-[400px]">
        <Loader />
      </div>

      <!-- Empty State -->
      <div v-else-if="error || bookings.length === 0"
        class="min-h-[500px] w-full flex flex-col justify-center items-center">
        <div class="mb-[20px] text-center">
          <img src="/assets/noReservations.webp" alt="No Reservations" class="scale-[0.5] mx-auto" />
          <div class="mt-[-30px]">
            <p class="inline-flex items-center gap-2 text-ink font-medium text-[1.5rem] tracking-[-0.02em] mb-2">
              <Icon name="fa6-solid:calendar-xmark" class="text-rose-600 text-[0.8em]" aria-hidden="true" />
              No reservations yet
            </p>
            <p class="max-w-[44ch] mx-auto text-dim text-[length:var(--fs-sm)] leading-relaxed mb-6">Start exploring and make your first booking today</p>
            <NuxtLink to="/"
              class="btn bg-rose-600 text-white hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
              Explore Stays
              <Icon name="fa6-solid:arrow-right" class="text-[1em]" aria-hidden="true" />
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Bookings Grid -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(16px,1.6vw,28px)]">
        <div v-for="booking in bookings.slice().reverse()" :key="booking._id"
          class="group relative bg-card rounded-[var(--r-md)] overflow-hidden shadow-[var(--shadow)] border border-line transition-[border-color,box-shadow] duration-300 hover:border-rose-200 hover:shadow-[0_2px_4px_#0000000a,0_14px_32px_-12px_#00000024]">

          <!-- Status Badge -->
          <div class="absolute top-4 right-4 z-10">
            <span
              :class="['inline-flex items-center gap-1.5 h-7 px-3 rounded-full border text-[length:var(--fs-xs)] font-medium whitespace-nowrap backdrop-blur-xs transition-all',
                booking.status === 'approved' ? 'bg-green-50 text-green-700 border-green-100' :
                booking.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                booking.status === 'confirmed' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                booking.status === 'rejected' ? 'bg-red-50 text-red-700 border-red-100' :
                'bg-slate-50 text-dim border-line']">
              <Icon :name="booking.status === 'pending' ? 'fa6-solid:hourglass-half' : booking.status === 'rejected' ? 'fa6-solid:circle-xmark' : 'fa6-solid:circle-check'" class="text-[1em]" aria-hidden="true" />
              {{ booking.status.toUpperCase() }}
            </span>
          </div>

          <!-- Header with Property Info -->
          <div class="bg-slate-50 border-b border-line text-ink p-[24px] pt-[20px] relative overflow-hidden">
            <div class="absolute top-0 right-0 w-[120px] h-[120px] bg-white/10 rounded-full -mr-[40px] -mt-[40px]"></div>
            
            <div class="relative z-10">
              <div class="flex items-start justify-between mb-[12px]">
                <div class="grid place-items-center size-11 rounded-[12px] bg-rose-50 border border-rose-100 text-rose-600">
                  <Icon name="fa6-solid:house-user" class="text-[20px]" aria-hidden="true" />
                </div>
              </div>
              
              <h3 class="text-[1.125rem] font-medium text-ink mb-3 line-clamp-2">
                {{ booking.listing.name }}
              </h3>
              <p class="inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-rose-50 text-rose-700 border border-rose-100 text-[length:var(--fs-xs)] font-medium whitespace-nowrap">
                <Icon name="fa6-solid:tag" class="mr-[4px] text-rose-600" inline aria-hidden="true" />
                {{ booking.listing.property_type }}
              </p>
            </div>
          </div>

          <!-- Content Section -->
          <div class="p-[24px] space-y-[18px]">
            
            <!-- Dates Container -->
            <div class="grid grid-cols-2 gap-[16px]">
              <div class="bg-slate-50 rounded-[14px] p-3 border border-line">
                <p class="text-dim text-[length:var(--fs-xs)] font-medium uppercase tracking-wide mb-[6px] flex items-center gap-1">
                  <Icon name="fa6-solid:arrow-right-to-bracket" class="text-[13px]" aria-hidden="true" />
                  Check-In
                </p>
                <p class="text-ink font-medium text-[15px]">
                  {{ new Date(booking.checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }}
                </p>
                <p class="text-dim text-[length:var(--fs-xs)] font-medium mt-[2px]">
                  {{ new Date(booking.checkIn).toLocaleDateString('en-US', { weekday: 'short' }) }}
                </p>
              </div>

              <div class="bg-slate-50 rounded-[14px] p-3 border border-line">
                <p class="text-dim text-[length:var(--fs-xs)] font-medium uppercase tracking-wide mb-[6px] flex items-center gap-1">
                  <Icon name="fa6-solid:arrow-right-from-bracket" class="text-[13px]" aria-hidden="true" />
                  Check-Out
                </p>
                <p class="text-ink font-medium text-[15px]">
                  {{ new Date(booking.checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }}
                </p>
                <p class="text-dim text-[length:var(--fs-xs)] font-medium mt-[2px]">
                  {{ new Date(booking.checkOut).toLocaleDateString('en-US', { weekday: 'short' }) }}
                </p>
              </div>
            </div>

            <!-- Guests Section -->
            <div class="bg-slate-50 rounded-[14px] p-[14px] border border-line">
              <p class="text-rose-700 text-[length:var(--fs-xs)] font-medium uppercase tracking-wide mb-[10px] flex items-center gap-1">
                <Icon name="fa6-solid:users" class="text-[13px]" aria-hidden="true" />
                Guests
              </p>
              <div class="flex gap-[12px]">
                <div class="flex-1 text-center">
                  <p class="text-dim text-[length:var(--fs-xs)] font-medium">Adults</p>
                  <p class="text-ink font-medium text-[16px] tabular-nums">{{ booking.guests.adults }}</p>
                </div>
                <div class="w-px bg-line"></div>
                <div class="flex-1 text-center">
                  <p class="text-dim text-[length:var(--fs-xs)] font-medium">Children</p>
                  <p class="text-ink font-medium text-[16px] tabular-nums">{{ booking.guests.children }}</p>
                </div>
                <div class="w-px bg-line"></div>
                <div class="flex-1 text-center">
                  <p class="text-dim text-[length:var(--fs-xs)] font-medium">Infants</p>
                  <p class="text-ink font-medium text-[16px] tabular-nums">{{ booking.guests.infants }}</p>
                </div>
              </div>
            </div>

            <!-- Amount Section -->
            <div class="bg-rose-50 rounded-[14px] p-[14px] border border-rose-100 flex items-center justify-between">
              <div>
                <p class="text-dim text-[length:var(--fs-xs)] font-medium uppercase tracking-wide">Total Amount</p>
              </div>
              <div class="text-right">
                <p class="text-rose-700 font-medium text-[1.5rem] tracking-[-0.03em] tabular-nums">${{ booking.totalAmount.toFixed(2) }}</p>
              </div>
            </div>

            <!-- View Details Button -->
            <button @click="openModal(booking)"
              class="btn bg-card text-ink border border-line hover:border-ink hover:bg-white w-full flex items-center justify-center gap-2 group/btn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
              <Icon name="fa6-solid:circle-info" class="text-[16px] group-hover/btn:scale-110 transition-transform" />
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Premium Modal -->
    <div v-if="showModal && selectedBooking" class="fixed inset-0 bg-ink/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div class="bg-card rounded-[var(--r-lg)] border border-line shadow-[0_24px_64px_-24px_#00000040] w-full max-w-[520px] max-h-[90vh] overflow-y-auto"
        v-motion="{
          initial: { scale: 0.8, opacity: 0, y: 30 },
          enter: {
            scale: 1,
            opacity: 1,
            y: 0,
            transition: {
              type: 'tween',
              duration: 400,
              ease: 'easeOut',
            },
          },
        }">

        <!-- Modal Header -->
        <div class="bg-card text-ink border-b border-line p-[28px] relative overflow-hidden">
          <div class="absolute top-0 right-0 w-[150px] h-[150px] bg-white/10 rounded-full -mr-[60px] -mt-[60px]"></div>
          
          <div class="relative z-10 flex items-start justify-between">
            <div>
              <div class="flex items-center gap-3 mb-[12px]">
                <div class="grid place-items-center size-12 rounded-[14px] bg-rose-50 border border-rose-100 text-rose-600">
                  <Icon name="fa6-solid:bookmark" class="text-[22px]" aria-hidden="true" />
                </div>
                <h2 class="text-[clamp(1.25rem,1rem+.8vw,1.5rem)] font-medium tracking-[-0.02em] text-ink">Booking Details</h2>
              </div>
            </div>
            <button @click="closeModal" aria-label="Close" class="inline-grid place-items-center size-11 rounded-full text-ink hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
              <Icon name="fa6-solid:xmark" class="text-[20px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        <!-- Modal Content -->
        <div class="p-[28px] space-y-[20px]">

          <!-- Property Info -->
          <div class="border-b border-line pb-[20px]">
            <p class="text-rose-700 text-[length:var(--fs-xs)] font-medium uppercase tracking-wider mb-2">
              <Icon name="fa6-solid:house" class="mr-[4px]" inline aria-hidden="true" />
              Property
            </p>
            <h3 class="text-[1.25rem] font-medium tracking-[-0.02em] text-ink mb-1.5">{{ selectedBooking.listing.name }}</h3>
            <p class="text-dim text-[length:var(--fs-sm)] leading-relaxed mb-3">{{ selectedBooking.listing.property_type }}</p>
            <NuxtLink :to="`/listing/${selectedBooking.listingId}`"
              class="inline-flex items-center gap-2 text-rose-700 hover:text-rose-800 font-medium text-[length:var(--fs-sm)] group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 rounded-sm">
              View Property
              <Icon name="fa6-solid:arrow-right" class="text-[12px] group-hover:translate-x-1 transition-transform" />
            </NuxtLink>
          </div>

          <!-- Dates Section -->
          <div class="space-y-[12px]">
            <p class="text-rose-700 text-[length:var(--fs-xs)] font-medium uppercase tracking-wider">
              <Icon name="fa6-solid:calendar-days" class="mr-[4px]" inline />
              Stay Duration
            </p>
            <div class="grid grid-cols-2 gap-[12px]">
              <div class="bg-slate-50 rounded-[14px] p-4 border border-line">
                <p class="text-dim text-[length:var(--fs-xs)] font-medium uppercase tracking-wide mb-2">Check-In</p>
                <p class="text-ink font-medium text-[16px] tabular-nums">{{ new Date(selectedBooking.checkIn).toLocaleDateString() }}</p>
              </div>
              <div class="bg-slate-50 rounded-[14px] p-4 border border-line">
                <p class="text-dim text-[length:var(--fs-xs)] font-medium uppercase tracking-wide mb-2">Check-Out</p>
                <p class="text-ink font-medium text-[16px] tabular-nums">{{ new Date(selectedBooking.checkOut).toLocaleDateString() }}</p>
              </div>
            </div>
          </div>

          <!-- Guests Section -->
          <div class="bg-slate-50 rounded-[14px] p-[18px] border border-line">
            <p class="text-rose-700 text-[length:var(--fs-xs)] font-medium uppercase tracking-wider mb-[14px]">
              <Icon name="fa6-solid:people-group" class="mr-[4px]" inline aria-hidden="true" />
              Guests
            </p>
            <div class="grid grid-cols-3 gap-[12px]">
              <div class="text-center">
                <p class="text-dim text-[length:var(--fs-xs)] font-medium mb-[6px]">Adults</p>
                <p class="text-ink font-medium text-[24px] tabular-nums">{{ selectedBooking.guests.adults }}</p>
              </div>
              <div class="text-center border-l border-r border-line">
                <p class="text-dim text-[length:var(--fs-xs)] font-medium mb-[6px]">Children</p>
                <p class="text-ink font-medium text-[24px] tabular-nums">{{ selectedBooking.guests.children }}</p>
              </div>
              <div class="text-center">
                <p class="text-dim text-[length:var(--fs-xs)] font-medium mb-[6px]">Infants</p>
                <p class="text-ink font-medium text-[24px] tabular-nums">{{ selectedBooking.guests.infants }}</p>
              </div>
            </div>
          </div>

          <!-- Amount Section -->
          <div class="bg-rose-50 rounded-[14px] p-[18px] border border-rose-100">
            <p class="text-rose-700 text-[length:var(--fs-xs)] font-medium uppercase tracking-wider mb-2">
              <Icon name="fa6-solid:hand-holding-dollar" class="mr-[4px]" inline aria-hidden="true" />
              Total Amount
            </p>
            <p class="text-rose-700 font-medium text-[2rem] tracking-[-0.03em] tabular-nums">${{ selectedBooking.totalAmount.toFixed(2) }}</p>
          </div>

          <!-- Special Requests -->
          <div v-if="selectedBooking.specialRequests"
            class="bg-slate-50 rounded-[14px] p-4 border border-line">
            <p class="text-rose-700 text-[length:var(--fs-xs)] font-medium uppercase tracking-wider mb-2">
              <Icon name="fa6-solid:note-sticky" class="mr-[4px]" inline aria-hidden="true" />
              Special Requests
            </p>
            <p class="text-ink text-[length:var(--fs-sm)] leading-relaxed">{{ selectedBooking.specialRequests }}</p>
          </div>

          <!-- Status Badge -->
          <div class="flex items-center justify-between p-4 bg-slate-50 rounded-[14px] border border-line">
            <p class="text-ink font-medium text-[length:var(--fs-sm)]">Booking Status</p>
            <span
              :class="['inline-flex items-center gap-1.5 h-7 px-3 rounded-full border text-[length:var(--fs-xs)] font-medium whitespace-nowrap', 
                selectedBooking.status === 'approved' ? 'bg-green-50 text-green-700 border-green-100' : 
                selectedBooking.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-100' : 
                selectedBooking.status === 'confirmed' ? 'bg-rose-50 text-rose-700 border-rose-100' : 
                selectedBooking.status === 'rejected' ? 'bg-red-50 text-red-700 border-red-100' : 
                'bg-slate-50 text-dim border-line']">
              {{ selectedBooking.status.toUpperCase() }}
            </span>
          </div>

          <!-- Finalize Button -->
          <div v-if="selectedBooking.status === 'approved' && new Date(selectedBooking.checkOut) < new Date()"
            class="pt-[8px]">
            <button @click="finalizeBooking"
              class="btn bg-rose-600 text-white hover:bg-rose-700 w-full flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-50 disabled:cursor-not-allowed">
              <Icon name="fa6-solid:flag-checkered" class="text-[18px]" aria-hidden="true" />
              Finalize Booking
            </button>
          </div>

          <!-- Close Button for Modal -->
          <button @click="closeModal"
            class="btn bg-card text-ink border border-line hover:border-ink hover:bg-white w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
            Close
          </button>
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
      selectedBooking: null,
      showModal: false
    };
  },
  mounted() {
    this.fetchBookings();
  },
  methods: {

    isCheckoutAfterToday(checkOutDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const checkOut = new Date(checkOutDate);
      checkOut.setHours(0, 0, 0, 0);
      return checkOut < today;
    },

    async fetchBookings() {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${useRuntimeConfig().public.apiBase}/air-bnb/reservation/made-reservations`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        this.bookings = response.data.bookings;
      } catch (err) {
        this.error = 'Failed to fetch bookings. Please try again.';
      } finally {
        this.loading = false;
      }
    },

    async finalizeBooking() {
      try {
        const token = localStorage.getItem('token');
        await axios.post(`${useRuntimeConfig().public.apiBase}/air-bnb/reservation/finalize-booking`, {
          bookingId: this.selectedBooking._id
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });

        alert('Thank you for choosing us...');
        this.showModal = false;
        this.selectedBooking = null;
      } catch (err) {
        alert('Failed to finalize booking. Please try again.');
      }
    },

    openModal(booking) {
      this.selectedBooking = booking;
      this.showModal = true;
    },

    closeModal() {
      this.selectedBooking = null;
      this.showModal = false;
    }
  }
};
</script>