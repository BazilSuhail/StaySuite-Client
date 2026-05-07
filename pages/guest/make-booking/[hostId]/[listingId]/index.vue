<template>
  <div
    class="flex flex-col md:flex-row mb-[calc(var(--sec)*.6)] mt-[70px] sm:mt-[90px] md:mt-[120px] justify-between wrap lg:w-[90vw] space-y-6 md:space-y-0 md:space-x-[clamp(24px,4vw,64px)]">

    <div v-if="error" class="text-red-700 text-center">
      <p class="inline-flex items-center gap-2"><Icon name="fa6-solid:triangle-exclamation" class="text-[1em]" aria-hidden="true" />An error occurred: {{ error }}</p>
    </div>
    <div v-else class="grid lg:grid-cols-7">
      <!-- Left Column (Booking Form) -->
      <div class="flex-1 space-y-6 lg:col-span-4">

        <div class="bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)] space-y-2">
          <h2 class="flex items-center gap-3 text-ink text-[clamp(1.5rem,1rem+1.4vw,2.25rem)] font-medium tracking-[-0.03em] leading-[1.1]">
            <Icon name="fa6-solid:calendar-check" class="text-rose-600 text-[0.8em] shrink-0" aria-hidden="true" />
            Request to book
          </h2>
          <p class="text-rose-700 flex items-center gap-2 text-[length:var(--fs-sm)]">
            <Icon name="fa6-solid:shield-halved" class="text-rose-600" aria-hidden="true" />
            <span>This is a rare find, it is usually booked.</span>
          </p>
        </div>

        <!-- Calendar Section -->
       <div class="bg-card border border-line rounded-[var(--r-md)] shadow-[var(--shadow)] py-[15px] xl:py-[25px] flex justify-center items-center">
        <div class="xl:scale-y-[1.1] scale-x-[1.1] xl:scale-x-[1.2]">
          <VDatePicker v-model="dateRange" v-model.range="dateRange" :disabled-dates="blockedDates" :allowed-dates="(date) => {
            return (
              !dateRange.value.start ||
              new Date(date) > new Date(dateRange.value.start)
            );
          }" />
        </div>
       </div>

        <!-- Selected Dates Section -->
        <div class="space-y-4 ">
          <div class="p-[15px] bg-card border border-line rounded-[var(--r-md)] shadow-[var(--shadow)]">
            <div class="flex justify-between items-center border-b border-line pb-2">
              <p class="text-[length:var(--fs-sm)] text-dim">Date</p>
              <Icon name="fa6-solid:pen-to-square" class="text-dim text-[16px]" aria-hidden="true" />
            </div>
            <div>
              <div
                class="flex items-center font-medium text-rose-700 px-[8px] border-b border-line pb-[7px] justify-between">
                <p>Check-In</p>
                <p>Check-Out</p>
              </div>
              <div class="flex mt-[15px] items-center font-medium text-ink px-[8px] pb-[7px] justify-between">
                <p v-if="dateRange.start">{{ dateRange.start.toDateString() }}</p>
                <p v-if="dateRange.end">{{ dateRange.end.toDateString() }}</p>
              </div>
            </div>
          </div>

          <!-- Guest Inputs -->
          <div class="space-y-4">
            <div class="bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)] space-y-2">
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium"><Icon name="fa6-solid:user" class="text-dim text-[14px]" aria-hidden="true" />Enter Number of Adults:</label>
              <input type="number" placeholder="Enter Number of Adults" v-model="guests.adults"
                class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600" />
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium"><Icon name="fa6-solid:child" class="text-dim text-[14px]" aria-hidden="true" />Enter Number of Children:</label>
              <input type="number" placeholder="Enter Number of children" v-model="guests.children"
                class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600" />
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium"><Icon name="fa6-solid:baby" class="text-dim text-[14px]" aria-hidden="true" />Enter Number of Infants:</label>
              <input type="number" placeholder="Enter Number of Infants" v-model="guests.infants"
                class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600" />
            </div>
          </div>

          <!-- Price Details Section -->
          <div class="bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)] space-y-2">
            <h3 class="flex items-center gap-2.5 text-ink text-[clamp(1.2rem,1rem+.6vw,1.6rem)] font-medium tracking-[-0.02em] leading-tight mb-4"><Icon name="fa6-solid:receipt" class="text-rose-600 text-[1.05em] shrink-0" aria-hidden="true" />Price details</h3>
            <div class="flex justify-between text-[length:var(--fs-sm)] leading-relaxed">
              <p>${{ listingPrice }} x {{ calculateNights() }} nights</p>
              <p>${{ listingPrice * calculateNights() }}</p>
            </div>
            <div class="flex justify-between text-green-700 text-[length:var(--fs-sm)] leading-relaxed">
              <p>Weekly stay discount</p>
              <p>-$15.08</p>
            </div>
            <div class="flex justify-between text-[length:var(--fs-sm)] leading-relaxed">
              <p>Cleaning fee</p>
              <p>$29.16</p>
            </div>
            <div class="flex justify-between text-[length:var(--fs-sm)] leading-relaxed">
              <p>Airbnb service fee</p>
              <p>$150.00</p>
            </div>
            <hr class="border-line" />
            <div class="flex justify-between font-medium text-ink">
              <p>Total (USD)</p>
              <p>${{ computedTotalAmount.toFixed(2) }}</p>
            </div>
          </div>
        </div>

        <!-- Special Requests Section -->
        <div class="space-y-4">
          <div class="bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)] space-y-2">
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium"><Icon name="fa6-solid:comment-dots" class="text-dim text-[14px]" aria-hidden="true" />Special Requests</label>
            <textarea placeholder="Enter Your Request ..." v-model="specialRequests"
              class="w-full min-h-32 px-4 pt-3 pb-[150px] leading-relaxed rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 no-scrollbar" />
          </div>
          <button @click="handleBooking" :disabled="!dateRange.start || !dateRange.end || !guests.adults"
            class="btn bg-rose-600 text-white hover:bg-rose-700 w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-50 disabled:cursor-not-allowed">
            <span class="text-[17px] font-medium">Continue</span>
            <Icon name="fa6-solid:calendar-check" class="text-[1em]" aria-hidden="true" />
          </button>
        </div>
      </div>

      <!-- Right Column (Listing Details) -->
      <div class="lg:col-span-3 lg:px-[18px] lg:mt-0 mt-[25px]">
        <div v-if="loading" class="flex justify-center items-center h-64">
          <div class="animate-spin rounded-full h-16 w-16 border-t-4 border-pink-600"></div>
        </div>

        <div v-else-if="listingDetails" class="space-y-6">
          <!-- Listing Details -->
          <div class="bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)]">
            <div class="flex items-center">
              <img :src="listingDetails.images.coverPicture" :alt="listingDetails.name" class="w-[75px] h-[75px] rounded-[14px] object-cover bg-ph mr-[15px]" />
              <div class="space-y-2">
                <h3 class="text-[1.0625rem] font-medium text-ink">{{ listingDetails.name }}</h3>
                <div class="flex items-center">
                  <Icon name="fa6-solid:star" class="text-yellow-500 text-[14px]" aria-hidden="true" />
                  <p class="font-medium ml-[5px] text-dim text-[length:var(--fs-sm)]">{{ listingDetails.rating || '' }}</p>

                  <Icon name="material-symbols-light:shield" class="text-gray-300 ml-[8px] mr-[4px] text-[19px]" /> 
                  <p class="text-[length:var(--fs-sm)] mb-[2px] text-dim font-medium">{{ listingDetails.property_type }}</p>
                </div>
                <div class="text-[length:var(--fs-sm)] font-medium text-dim">{{ listingDetails.address.suburb }}, {{ listingDetails.address.country }}</div>
              </div>
            </div>
          </div>

          <!-- Price Details -->
          <div class="bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)] space-y-2">
            <h3 class="flex items-center gap-2.5 text-ink text-[clamp(1.2rem,1rem+.6vw,1.6rem)] font-medium tracking-[-0.02em] leading-tight mb-4"><Icon name="fa6-solid:receipt" class="text-rose-600 text-[1.05em] shrink-0" aria-hidden="true" />Price details</h3>
            <div class="flex justify-between text-[length:var(--fs-sm)] leading-relaxed">
              <p>${{ listingDetails.price }} x {{ calculateNights() }} nights</p>
              <p>${{ listingDetails.price * calculateNights() }}</p>
            </div>
            <div class="flex justify-between text-green-700 text-[length:var(--fs-sm)] leading-relaxed">
              <p>Weekly stay discount</p>
              <p>-$113.28</p>
            </div>
            <div class="flex justify-between text-[length:var(--fs-sm)] leading-relaxed">
              <p>Cleaning fee</p>
              <p>$29.16</p>
            </div>
            <div class="flex justify-between text-[length:var(--fs-sm)] leading-relaxed">
              <p>Airbnb service fee</p>
              <p>$160.03</p>
            </div>
            <hr class="border-line" />
            <div class="flex justify-between font-medium text-ink">
              <p>Total (USD)</p>
              <p>${{ (listingDetails.price * calculateNights()) + 160 + 29 - 113 }}</p>
            </div>
          </div> 
          </div> 
        </div> 

    </div>
  </div>
</template>


<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios';
import { useToastStore } from '@/store/toast.js';

const { listingId, hostId } = useRoute().params;
const router = useRouter();
const { show: showToast } = useToastStore();

const listingDetails = ref(null);
const listingPrice = ref(20);
const dateRange = ref({ start: null, end: null });
const guests = ref({ adults: 1, children: 0, infants: 0 });
const specialRequests = ref('');
const blockedDates = ref([]);
const loading = ref(true);
const error = ref(null);

const calculateNights = () => {
  if (!dateRange.value.start || !dateRange.value.end) return 0;
  const start = new Date(dateRange.value.start);
  const end = new Date(dateRange.value.end);
  const diffTime = Math.abs(end - start);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

const isDateValid = computed(() => {
  return (
    dateRange.value.start &&
    dateRange.value.end &&
    new Date(dateRange.value.end) > new Date(dateRange.value.start)
  );
});

const fetchListingDetails = async () => {
  loading.value = true;
  error.value = null;
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${useRuntimeConfig().public.apiBase}/air-bnb/home/listing-details/${listingId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    listingDetails.value = response.data.listing;
    listingPrice.value = response.data.listing.price;
  } catch (err) {
    error.value = 'Failed to fetch listing details. Please try again later.';
    console.error('Error fetching listing details:', err);
  } finally {
    loading.value = false;
  }
};

const fetchBlockedDates = async () => {
  try {
    const response = await axios.get(`${useRuntimeConfig().public.apiBase}/air-bnb/reservation/get-reserved-bookings/${listingId}`);
    blockedDates.value = response.data.blockedDates.map((date) => new Date(date));
  } catch (err) {
    console.error('Error fetching blocked dates:', err);
    error.value = 'Failed to load blocked dates. Please try again later.';
  }
};

const computedTotalAmount = computed(() => {
  const nights = calculateNights();
  return listingPrice.value * nights + 29.16 + 150.00 - 15.00;
});

const handleBooking = async () => {
  if (!isDateValid.value || !guests.value.adults) {
    alert('Please complete all fields with valid data.');
    return;
  }

  try {
    const token = localStorage.getItem('token');
    await axios.post(
      `${useRuntimeConfig().public.apiBase}/air-bnb/reservation/create-booking`,
      {
        listingId,
        checkIn: dateRange.value.start,
        checkOut: dateRange.value.end,
        guests: guests.value,
        specialRequests: specialRequests.value,
        totalAmount: computedTotalAmount.value,
        hostId,
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    showToast('Booking successful!');
    router.push('/guest/reserved-bookings');
  } catch (err) {
    console.error('Booking error:', err);
    showToast('Booking failed, please try again later.');
  }
};

onMounted(() => {
  fetchListingDetails();
  fetchBlockedDates();
});
</script>