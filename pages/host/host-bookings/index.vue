<template>
  <div v-if="loading">
    <Loader/>
  </div>

  <div v-else class="bg-slate-100 pt-[clamp(112px,9vw,150px)] pb-[calc(var(--sec)*.6)] min-h-screen justify-center items-center">
    <div class="wrap lg:w-[90vw]">
      <h3 class="flex items-center gap-3 text-ink text-[clamp(1.75rem,1.1rem+1.9vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1] mb-4">
        <Icon name="fa6-solid:calendar-check" class="text-rose-600 text-[0.8em] shrink-0" aria-hidden="true" />
        Applied Bookings On Your Properties:
      </h3>
      <div class="h-px bg-line mb-[clamp(28px,3.5vw,48px)]"></div>

      <div v-if="error">
        <div class="flex flex-col gap-4 py-[clamp(64px,8vw,120px)] min-h-screen justify-center items-center text-center">
          <img src="/assets/noReservations.webp" alt="" class="scale-[0.4]" />
          <p class="inline-flex items-center gap-2 max-w-[44ch] text-dim text-[length:var(--fs-sm)] leading-relaxed">
            <Icon name="fa6-solid:triangle-exclamation" class="text-rose-600 text-[1.25em] shrink-0" aria-hidden="true" />
            No reservations made on any of your listings.
          </p>
        </div>
      </div>

      <div v-else class="grid gap-[clamp(16px,1.6vw,28px)] grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="booking in bookings" :key="booking._id"
          class="bg-card flex flex-col rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] overflow-hidden pb-4 transition-shadow duration-300 ease-in-out hover:shadow-[0_2px_4px_#0000000a,0_14px_32px_-12px_#00000024]">
          <div
            class="flex px-4 pt-3 bg-rose-700 items-center md:mb-0 mb-[15px] space-x-2 pb-[8px] border-b-[2px] border-rose-700">
            <div
              class="w-[28px] h-[28px] md:w-[28px] md:h-[28px] rounded-full flex items-center justify-center text-[28px] bg-rose-50 text-rose-600">
              <Icon name="fa6-solid:calendar-days" class="text-[15px]" aria-hidden="true"/>
            </div>
            <div class="flex w-[95%] pb-[4px] justify-between items-center">
              <div class="font-medium text-[14px] md:text-[18px] text-rose-50">
                <p>{{ booking.listingDetails.name.slice(0, 20) || 'N/A' }}</p>
              </div>
              <NuxtLink :to="`/listing/${booking.listingId}`"
                class="text-rose-50 w-[110px] text-[14px] hover:text-red-300 hover:underline cursor-pointer flex items-center">
                See Listings
                <Icon name="fa6-solid:arrow-right" class="ml-[5px] text-[15px] mt-[2px]" aria-hidden="true" />
              </NuxtLink>
            </div>
          </div>

          <div class="ml-[53px] md:mt-[15px]">
            <div class="flex items-center gap-2.5 py-1.5">
              <Icon name="fa6-solid:arrow-right-to-bracket" class="text-dim text-[15px] w-5 shrink-0" aria-hidden="true" />
              <p class="text-dim text-[length:var(--fs-xs)] font-medium">Check-In</p>
              <p class="ml-auto font-medium text-[length:var(--fs-sm)] text-green-700 tabular-nums">{{ new Date(booking.checkIn).toDateString() }}</p>
            </div>
            <div class="flex items-center gap-2.5 py-1.5">
              <Icon name="fa6-solid:arrow-right-from-bracket" class="text-dim text-[15px] w-5 shrink-0" aria-hidden="true" />
              <p class="text-dim text-[length:var(--fs-xs)] font-medium">Check-Out</p>
              <p class="ml-auto font-medium text-[length:var(--fs-sm)] text-ink tabular-nums">{{ new Date(booking.checkOut).toDateString() }}</p>
            </div>
            <div class="flex items-center gap-2.5 py-1.5">
              <Icon name="fa6-solid:house" class="text-dim text-[15px] w-5 shrink-0" aria-hidden="true" />
              <p class="text-dim text-[length:var(--fs-xs)] font-medium">Property Type</p>
              <p class="ml-auto font-medium text-[length:var(--fs-sm)] text-ink">{{ booking.listingDetails.property_type }}</p>
            </div>
            <div class="flex mt-2 items-center gap-2.5 py-1.5">
              <Icon name="fa6-solid:hourglass-half" class="text-dim text-[15px] w-5 shrink-0" aria-hidden="true" />
              <p class="text-dim text-[length:var(--fs-xs)] font-medium">Status</p>
              <p
                :class="`${getStatusClass(booking.status)} ml-auto inline-flex items-center h-7 px-3 rounded-full text-[length:var(--fs-xs)] font-medium whitespace-nowrap text-white`">
                {{ booking.status }}
              </p>
            </div>
          </div>

          <p class="mt-[15px] ml-[53px] flex gap-3 items-center text-rose-700 cursor-pointer underline underline-offset-4"
            @click="fetchGuestDetails(booking.userID)">
            <Icon name="fa6-solid:phone" class="text-[15px]" aria-hidden="true" />
            <span>User Contact/Info</span>
          </p>

          <div class="flex gap-3 mx-4 mt-4 pt-4 border-t border-line">
            <button @click="updateStatus(booking._id, 'rejected')"
              class="btn bg-card text-red-700 border border-red-200 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
              <Icon name="fa6-solid:xmark" aria-hidden="true" />
              Reject
            </button>
            <button @click="updateStatus(booking._id, 'approved')"
              class="btn btn-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
              <Icon name="fa6-solid:check" aria-hidden="true" />
              Approve
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Guest Details Modal -->

    <div v-if="showModal"
      class="fixed inset-0 bg-ink/50 backdrop-blur-xs flex items-center justify-center  px-[18px] sm:px-[95px] md:px-[145px] lg:px-[280px] xl:px-0 z-50">
      <div class="bg-card rounded-[var(--r-lg)] border border-line shadow-[0_24px_64px_-24px_#00000040] p-[clamp(20px,2.4vw,36px)] w-full xl:w-[460px]" v-motion="{
        initial: { y: 900, opacity: 0, scale: 0 },
        enter: {
          y: 0,
          opacity: 1,
          scale: 1,
          transition: {
            type: 'tween',
            duration: 400,
            ease: 'easeOut',
          },
        },
      }">
        <div v-if="modalLoading" class="flex justify-center items-center">
          Loading ...
        </div>
        <div v-else-if="guestDetails" class="relative">
          <button @click="showModal = false"
            class="absolute -top-3 -right-3 inline-grid place-items-center size-11 rounded-full text-ink hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
            aria-label="Close Modal">
            <Icon name="fa6-solid:xmark" aria-hidden="true" />
          </button>

          <div class="flex items-center pt-[5px] mb-4">
            <div class="rounded-full shrink-0 flex items-center justify-center">
              <Icon name="fa6-solid:circle-user" class="text-dim text-[50px]" aria-hidden="true" />
            </div>
            <h2 class="text-xl font-medium text-ink ml-4">{{ guestDetails.username }}</h2>
          </div>

          <div class="space-y-[13px]">
            <p class="flex items-center gap-2">
              <label
                class="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[17px] text-rose-100 bg-rose-600">
                <Icon name="fa6-solid:envelope" aria-hidden="true" />
              </label>
              {{ guestDetails.email }}
            </p>
            <p class="flex items-center text-[14px] gap-2">
              <label
                class="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[17px] text-rose-100 bg-rose-600">
                <Icon name="fa6-solid:phone" aria-hidden="true" />
              </label>
              {{ guestDetails.phoneNumber || `No Phone number added by ${guestDetails.username}` }}
            </p>
            <p class="flex items-center gap-2">
              <label
                class="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[17px] text-rose-100 bg-rose-600">
                <Icon name="fa6-solid:map-location-dot" aria-hidden="true" />
              </label>
              <strong>Lives In:</strong> {{ guestDetails.location.city }}, {{ guestDetails.location.country }}
            </p>
            <p class="flex items-center gap-2">
              <label
                class="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[17px] text-rose-100 bg-rose-600">
                <Icon name="fa6-solid:id-card" aria-hidden="true" />
              </label>
              <strong>Bio:</strong> {{ guestDetails.bio }}
            </p>
          </div>

          <div class="mt-4 border-t border-line pt-3">
            <p class="flex items-center gap-2">
              <Icon name="material-symbols-light:person-celebrate" class="text-rose-600 text-[22px]" aria-hidden="true" />
              <strong>Social Links:</strong>
            </p>
            <ul class="list-none mt-3 flex gap-2">
              <li v-if="guestDetails.socialLinks?.facebook"
                class="size-11 rounded-full text-ink border border-line bg-card flex items-center justify-center overflow-hidden hover:bg-slate-100 transition-colors">
                <NuxtLink :to="guestDetails.socialLinks.facebook" target="_blank" rel="noopener noreferrer"
                  class="grid place-items-center size-full rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                  <Icon name="fa:facebook" class="text-[16px]" aria-hidden="true" />
                </NuxtLink>
              </li>
              <li v-if="guestDetails.socialLinks?.instagram"
                class="size-11 rounded-full text-ink border border-line bg-card flex items-center justify-center overflow-hidden hover:bg-slate-100 transition-colors">
                <NuxtLink :to="guestDetails.socialLinks.instagram" target="_blank" rel="noopener noreferrer"
                  class="grid place-items-center size-full rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                  <Icon name="fa:instagram" class="text-[16px]" aria-hidden="true" />
                </NuxtLink>
              </li>
              <li v-if="guestDetails.socialLinks?.linkedin"
                class="size-11 rounded-full text-ink border border-line bg-card flex items-center justify-center overflow-hidden hover:bg-slate-100 transition-colors">
                <NuxtLink :to="guestDetails.socialLinks.linkedin" target="_blank" rel="noopener noreferrer"
                  class="grid place-items-center size-full rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                  <Icon name="fa:linkedin" class="text-[16px]" aria-hidden="true" />
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
        <div v-else class="relative">
          <button @click="closeModal" class="absolute -top-3 -right-3 inline-grid place-items-center size-11 rounded-full text-ink hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
            aria-label="Close Modal">
            <Icon name="fa6-solid:xmark" class="text-[18px]" aria-hidden="true" />
          </button>
          <p>No details available.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import Loader from '@/components/Loaders/Loader.vue';

export default {
  name: 'HostBookings',
  components: {
        Loader,
    },
  setup() {
    const bookings = ref([]);
    const error = ref('');
    const loading = ref(true);
    const showModal = ref(false);
    const guestDetails = ref(null);
    const modalLoading = ref(false);

    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(
          `${useRuntimeConfig().public.apiBase}/air-bnb/manage-bookings/host-listings-bookings`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        bookings.value = response.data;
      } catch (err) {
        error.value = err.response?.data?.message || 'Failed to fetch bookings. Please try again.';
        console.error('Error fetching bookings:', err.response?.data || err.message);
      } finally {
        loading.value = false;
      }
    };

    const updateStatus = async (bookingID, status) => {
      try {
        const token = localStorage.getItem('token');
        await axios.put(
          `${useRuntimeConfig().public.apiBase}/air-bnb/manage-bookings/update-booking-status`,
          { bookingID, status },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert('Booking status updated successfully!');
        // Optionally, refetch bookings to update the UI
        fetchBookings();
      } catch (err) {
        console.error('Error updating booking status:', err.response?.data || err.message);
        alert('Failed to update booking status.');
      }
    };

    const fetchGuestDetails = async (userId) => {
      modalLoading.value = true;
      try {
        const response = await axios.get(
          `${useRuntimeConfig().public.apiBase}/air-bnb/manage-bookings/get-reservers-details/${userId}`,
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
        guestDetails.value = response.data;
        showModal.value = true;
      } catch (err) {
        console.error('Error fetching guest details:', err.response?.data || err.message);
        alert('Failed to fetch guest details.');
      } finally {
        modalLoading.value = false;
      }
    };

    onMounted(() => {
      window.scrollTo(0, 0);
      fetchBookings();
    });

    return {
      bookings,
      error,
      loading,
      showModal,
      guestDetails,
      modalLoading,
      fetchGuestDetails,
      updateStatus,
    };
  },
  methods: {
    getStatusClass(status) {
      switch (status) {
        case "approved":
          return "bg-green-800";
        case "pending":
          return "bg-yellow-600";
        case "rejected":
          return "bg-red-800";
        default:
          return "text-gray-800";
      }
    },
  }
};
</script>