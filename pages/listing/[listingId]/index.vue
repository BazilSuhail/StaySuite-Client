<template>
  <div v-if="loading">
    <LisitngDetailsLoader />
  </div>
  <div v-else-if="error" class="text-center text-red-600">
    <span>{{ error }}</span>
  </div>
  <div v-else class="wrap lg:w-[90vw] overflow-x-hidden min-h-screen pb-[calc(var(--sec)*.6)] lg:py-6 text-ink">

    <div class="mt-[clamp(96px,8vw,120px)] mb-5 flex items-center">
      <Icon name="fa6-solid:house-chimney" class="md:text-[22px] text-[16px] md:mr-[12px] mr-[5px] text-rose-600 shrink-0" aria-hidden="true" />
      <div class="text-ink text-[clamp(1.75rem,1.1rem+1.9vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1]">{{ listing.name }}</div>
    </div>

    <Reviews v-if="showModal" :listingId="listingId" :ratingReviews="ratingReviews" @close="handleCloseReviews" />

    <div v-if="isListingPicturesModalOpen"
      class="fixed inset-0 bg-ink/50 backdrop-blur-xs flex justify-center items-center z-50">
      <div
        class="bg-card rounded-[var(--r-lg)] border border-line shadow-[0_24px_64px_-24px_#00000040] overflow-y-auto pb-[25px] no-scrollbar h-[80vh] w-[95vw] px-[8px] space-y-[8px] flex flex-col md:w-[90vw] mx-4 md:mx-auto"
        v-motion="{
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
        <button @click="isListingPicturesModalOpen = false" aria-label="Close photos" class="sticky top-0 ml-auto size-11 grid place-items-center rounded-full bg-card text-ink hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
          <Icon name="fa6-solid:xmark" class="text-[22px]" aria-hidden="true" />
        </button>
        <div class="h-[210px] sm:h-[350px]">
          <img :src="listing.images.coverPicture" :alt="listing.title" class="w-full rounded-[var(--r-md)] h-full object-cover" />
        </div>
        <div class="flex flex-col space-y-[8px]">
          <div v-for="(url, index) in listing.images.additionalPictures.slice(0, 4)" :key="index"
            class="h-[210px] sm:h-[350px]">
            <img :src="url" :alt="'Additional ' + (index + 1)" class="w-full rounded-[var(--r-md)] h-full object-cover" />
          </div>
        </div>
      </div>
    </div>

    <div class="relative grid w-full overflow-hidden gap-[6px] grid-cols-5 rounded-[var(--r-md)]">
      <button @click="isListingPicturesModalOpen = true"
        class="lg:hidden absolute top-[10px] right-[15px] inline-flex items-center gap-2 h-11 px-4 rounded-full bg-white/95 text-ink border border-line shadow-[var(--shadow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"><Icon name="fa6-solid:images" class="text-[14px]" aria-hidden="true" />See Photos</button>

      <div class="group col-span-5 h-[250px] sm:h-[350px] md:h-[430px] md:col-span-3 bg-ph overflow-hidden">
        <img :src="listing.images.coverPicture" :alt="listing.title" class="w-full h-full object-cover transition-[scale] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]" />
      </div>

      <div class="hidden h-[430px] col-span-2 md:grid grid-cols-2 grid-rows-2 gap-[6px]">
        <div v-for="(url, index) in listing.images.additionalPictures.slice(0, 4)" :key="index"
          class="flex items-center justify-center h-full">
          <img :src="url" :alt="'Additional ' + (index + 1)" class="w-full h-full object-cover" />
        </div>
      </div>
    </div>

    <div class="mt-[clamp(28px,3vw,48px)] mx-auto md:p-2 space-y-6 md:space-y-8 lg:grid lg:grid-cols-3 lg:gap-[clamp(32px,4vw,64px)] lg:space-y-0">
      <div class="lg:col-span-2 space-y-4">
        <div class="flex md:flex-row flex-col md:justify-between md:items-center space-y-4">
          <div>
            <h2 class="text-[18px] lg:text-2xl font-medium tracking-[-0.02em] text-ink">{{ listing.property_type || '' }} In {{
              listing.address.suburb || '' }},
              {{ listing.address.country || '' }}</h2>
            <p class="text-dim">{{ listing.bedrooms }} beds · {{ listing.bathrooms }} Shared bathroom</p>
          </div>
          <FavoriteButton v-if="userRole === 'Guest'" :listingId="listingId"
            :isInitiallyFavorited="isInitiallyFavorited" />
        </div>

        <div
          class="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-5 bg-card border border-line shadow-[var(--shadow)] px-[8px] md:px-[45px] py-[15px] rounded-[var(--r-md)] space-y-2 md:space-y-0 md:flex-row md:items-center md:space-x-4">
          <div class="flex flex-col items-center justify-center gap-1 px-4 py-3 border-r border-line last:border-r-0">
            <Icon name="fa6-solid:trophy" class="text-[22px] lg:text-[30px]" aria-hidden="true" />
            <div class="mt-[5px] text-[length:var(--fs-xs)] flex md:text-[15px] font-medium text-ink">Guest <div class="ml-[4px]">Favourite</div>
            </div>
          </div>

          <p class="text-[length:var(--fs-sm)] font-medium text-dim leading-relaxed border-r border-line col-span-2 lg:block hidden text-center">
            One of the most loved homes on Airbnb, according to guests
          </p>

          <div class="flex flex-col items-center justify-center gap-1 px-4 py-3 border-r border-line last:border-r-0">
            <p class="text-ink text-[1.375rem] font-medium tracking-[-0.03em] tabular-nums leading-none">{{ ratingReviews.averageRating }}</p>
            <div class="flex">
              <Icon name="fa6-solid:star" v-for="index in Math.floor(ratingReviews.averageRating)"
                :key="'full-' + index" size="15" class="text-yellow-500" />
              <Icon name="fa6-solid:star-half-stroke" v-if="ratingReviews.averageRating % 1 >= 0.5" size="15"
                class="text-yellow-500" />
              <Icon name="fa6-solid:star"
                v-for="index in 5 - Math.floor(ratingReviews.averageRating) - (ratingReviews.averageRating % 1 >= 0.5 ? 1 : 0)"
                :key="'empty-' + index" size="15" class="text-gray-300" />
            </div>
          </div>

          <button @click="showModal = true" class="flex flex-col items-center justify-center gap-1 px-4 py-3 rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
            <span class="text-rose-700 text-[1.375rem] font-medium tracking-[-0.03em] tabular-nums leading-none">{{ ratingReviews.reviewCount }}</span>
            <span class="text-rose-700 font-medium text-[length:var(--fs-sm)] underline underline-offset-4">Review{{
              ratingReviews.reviewCount === 1 ? "" : "s" }}</span>
          </button>
        </div>

        <div class="flex items-center space-x-3">
          <div class="grid place-items-center size-10 rounded-full bg-ph text-dim"><Icon name="fa6-solid:circle-user" class="text-[22px]" aria-hidden="true" /></div>
          <div>
            <p class="font-medium text-ink">{{ hostdetails.name }}</p>
            <p class="text-dim text-[length:var(--fs-sm)]">{{ calculateHostTime() }}</p>
          </div>
        </div>

        <div>
          <div class="flex items-start space-x-2 text-[17px] mb-[32px]">
            <Icon name="fa6-solid:medal" class="text-rose-600 mt-[3px] text-[22px] mr-[15px] shrink-0" aria-hidden="true" />
            <div>
              <p class="font-medium text-ink">Top 5% of homes</p>
              <p class="text-dim leading-relaxed">This home is highly ranked based on ratings, reviews, and reliability.</p>
            </div>
          </div>

          <div class="flex items-start space-x-2 text-[17px] mb-[32px]">
            <Icon name="fa6-solid:bed" class="text-rose-600 mt-[3px] text-[22px] mr-[15px] shrink-0" aria-hidden="true" />
            <div>
              <p class="font-medium text-ink">{{ listing.bedrooms || '' }} Bed Room{{ listing.bedrooms > 1 && 's' }}</p>
              <p class="text-dim leading-relaxed">Your own {{ listing.bedrooms || '' }} bedroom{{ listing.bedrooms > 1 && 's' }} in
                the {{ listing.property_type }}, plus access to shared spaces.</p>
            </div>
          </div>

          <div class="flex items-start space-x-2 text-[17px] mb-[32px]">
            <Icon name="fa6-solid:bath" class="text-rose-600 mt-[3px] text-[22px] mr-[15px] shrink-0" aria-hidden="true" />
            <div>
              <p class="font-medium text-ink">{{ listing.bathrooms || '' }} Bath Room{{ listing.bathrooms > 1 && 's' }}</p>
              <p class="text-dim leading-relaxed">Your own {{ listing.bathrooms || '' }} bathroom{{ listing.bathrooms > 1 && 's' }}
                in the {{ listing.property_type }} and access to shared spaces.</p>
            </div>
          </div>

          <div class="flex items-start space-x-2 text-[17px] mb-[32px]">
            <Icon name="fa6-solid:list-check" class="text-rose-600 mt-[3px] text-[22px] mr-[15px] shrink-0" aria-hidden="true" />
            <div>
              <p class="font-medium text-ink">Amenities</p>
              <div class="flex flex-wrap items-center">
                <p v-for="(amenity, index) in listing.amenities" :key="index"
                  class="mt-[8px] mr-[10px] inline-flex items-center gap-1.5 min-h-7 px-3 py-1 break-words rounded-full bg-slate-50 text-dim border border-line text-[length:var(--fs-xs)] font-medium">
                  {{ amenity }}</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 class="flex items-center gap-2.5 text-ink text-[clamp(1.2rem,1rem+.6vw,1.6rem)] font-medium tracking-[-0.02em] leading-tight mb-4"><Icon name="fa6-solid:align-left" class="text-rose-600 text-[1.05em] shrink-0" aria-hidden="true" />About this place</h3>
          <p class="text-[length:var(--fs-sm)] leading-relaxed break-words text-dim">{{ listing.summary }}</p>
        </div>

        <AddRating v-if="userLoginStatus" :listingId="listingId" />
      </div>

      <div class="space-y-4">
        <div class="bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)] space-y-[18px]">
          <div class="flex justify-between items-center">
            <p class="text-[1.75rem] font-medium tracking-[-0.03em] tabular-nums text-ink">{{ listing.price }}</p>
            <p class="text-dim text-[length:var(--fs-sm)] font-medium">/ night</p>
          </div>

          <div class="rounded-[14px] border border-line py-4 w-full">
            <div class="grid grid-cols-2 px-[15px] border-b border-line pb-4 gap-4">
              <div class="space-y-1">
                <p class="inline-flex items-center gap-1.5 text-dim text-[length:var(--fs-xs)] font-medium"><Icon name="fa6-solid:calendar-days" class="text-[14px]" aria-hidden="true" />CHECK-IN</p>
                <p class="text-ink text-[length:var(--fs-sm)] font-medium">6/25/2025</p>
              </div>
              <div class="space-y-1">
                <p class="inline-flex items-center gap-1.5 text-dim text-[length:var(--fs-xs)] font-medium"><Icon name="fa6-solid:calendar-days" class="text-[14px]" aria-hidden="true" />CHECKOUT</p>
                <p class="text-ink text-[length:var(--fs-sm)] font-medium">7/4/2025</p>
              </div>
            </div>
            <div class="px-4 pt-4">
              <div class="space-y-1">
                <p class="inline-flex items-center gap-1.5 text-dim text-[length:var(--fs-xs)] font-medium"><Icon name="fa6-solid:users" class="text-[14px]" aria-hidden="true" />Max Accomodation</p>
                <p class="text-ink text-[length:var(--fs-sm)] font-medium">{{ listing.maxGuests }} {{ listing.maxGuests > 1 ?
                  'Guests' : 'Guest' }}</p>
              </div>
            </div>
          </div>
          <div>
            <button v-if="userRole === 'Guest'" @click="handleBooking(listingId)"
              class="btn bg-rose-600 text-white hover:bg-rose-700 w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-50 disabled:cursor-not-allowed">
              Reserve
              <Icon name="fa6-solid:calendar-check" class="text-[14px]" aria-hidden="true" />
            </button>
            <div v-else class="w-full flex flex-col">
              <div class="w-full h-12 grid place-items-center bg-rose-100 text-rose-700 border border-rose-200 font-medium rounded-[14px]">
                Reserve
              </div>
              <NuxtLink to="/authentication/signIn"
                class="text-rose-700 underline underline-offset-4 font-medium w-full text-[length:var(--fs-sm)] text-center mt-2 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                Login as a Guest To Reserve a booking
              </NuxtLink>
            </div>
          </div>

          <p class="text-center text-dim font-medium text-[length:var(--fs-sm)]">You won't be charged yet</p>

          <div class="space-y-1 text-dim font-medium text-[length:var(--fs-sm)]">
            <div class="flex justify-between">
              <p>${{ listing.price }} x 7 nights</p>
              <p>${{ listing.price * 7 }}</p>
            </div>
            <div class="flex justify-between">
              <p>Cleaning fee</p>
              <p>$29</p>
            </div>
            <div class="flex justify-between">
              <p>Airbnb service fee</p>
              <p>$89</p>
            </div>
          </div>
          <div class="mx-auto h-px bg-line"></div>
          <div class="flex justify-between font-medium text-ink">
            <p>Total before taxes</p>
            <p>${{ (listing.price * 7) + 29 + 89 }}</p>
          </div>
        </div>

        <div class="bg-card border border-line rounded-[var(--r-md)] p-4 shadow-[var(--shadow)]">
          <p class="text-rose-700 font-medium">
            {{ listing.bookingsMade > 20 ? 'This is a rare find' : 'Seize this exclusive opportunity now.' }}
          </p>
          <p class="text-dim text-[length:var(--fs-sm)]">{{ listing.bookingsMade || "" }} booking made {{ listing.bookingsMade > 1
            && 's' }} till now</p>
        </div>

      </div>
    </div>

  </div>
</template>


<script>
import { ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useAuthStore } from '@/store/auth';
import Reviews from '@/components/Reviews.vue';
import AddRating from '@/components/AddRating.vue';
import FavoriteButton from '@/components/FavoriteButton.vue';
import axios from 'axios';
import { isLoggedIn } from '../../../composables/isLoggedIn.js';
import LisitngDetailsLoader from '@/components/Loaders/LisitngDetailsLoader.vue';



export default {
  name: 'ListingDetails',
  components: {
    Reviews,
    AddRating,
    LisitngDetailsLoader,
    FavoriteButton,
  },
  setup() {
    // Set the initial title
    useHead({
      title: 'StaySuite - Property Details',
      meta: [
        { name: 'description', content: 'View detailed information about this property on StaySuite.' },
      ],
    });

    const route = useRoute();
    const listingId = route.params.listingId;
    const router = useRouter();
    const authStore = useAuthStore();
    const { userRole } = storeToRefs(authStore);
    const listing = ref(null);
    const hostListingId = ref(null);
    const userLoginStatus = ref(null);
    const hostdetails = ref(null);
    const isInitiallyFavorited = ref(true);
    const loading = ref(true);
    const error = ref(null);
    const ratingerror = ref(null);
    const isListingPicturesModalOpen = ref(false);
    const ratingReviews = ref([]);

    const showModal = ref(false);

    // Method to handle the Reviews close event
    const handleCloseReviews = () => {
      showModal.value = false;
    }

    const fetchReviewCountAndRating = async () => {
      try {
        const response = await axios.get(`${useRuntimeConfig().public.apiBase}/air-bnb/listing-rating/rating-review-count/${listingId}`);
        ratingReviews.value = response.data;
      } catch (err) {
        ratingerror.value = 'Failed to fetch reviews. Please try again.';
        console.error('Error fetching reviews:', err.response?.data || err.message);
      }
    };

    const fetchListingDetails = async () => {
      try {
        const token = userLoginStatus.value ? localStorage.getItem('token') : null;
        const response = await axios.get(`${useRuntimeConfig().public.apiBase}/air-bnb/home/${userLoginStatus.value ? 'listings' : 'listing-details'}/${listingId}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        listing.value = response.data.listing;
        isInitiallyFavorited.value = response.data.isLiked;
        hostdetails.value = response.data.hostDetails;
        hostListingId.value = response.data.listing.hostID.toString();
        //console.log(response.data.listing.hostID)
        //console.log(response.data.listing.category)
        loading.value = false;
      }
      catch (err) {
        error.value = 'Failed to fetch listing details';
        loading.value = false;
        console.error('Error fetching listing details:', err);
      }
    };

    onMounted(() => {
      window.scrollTo(0, 0);
      userLoginStatus.value = isLoggedIn();
      fetchReviewCountAndRating();
    });

    watch(userLoginStatus, () => {
      if (userLoginStatus.value !== null) {
        fetchListingDetails();
      }
    });

    const calculateHostTime = () => {
      const time = Math.floor(Math.random() * 3) + 1;
      return time === 1 ? `Hosted for ${time} year` : `Hosted for ${time} years`;
    };

    const handleBooking = () => {
      router.push(`/guest/make-booking/${hostListingId.value}/${listingId}`);
    };

    return {
      listing,
      listingId,
      userRole,
      userLoginStatus,
      hostdetails,
      isInitiallyFavorited,
      loading,
      error,
      ratingerror,
      handleCloseReviews, // Expose the new method
      showModal,
      isListingPicturesModalOpen,
      ratingReviews,
      calculateHostTime,
      handleBooking,
    };
  },
};
</script>
