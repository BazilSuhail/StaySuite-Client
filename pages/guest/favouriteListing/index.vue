<template>
    <div class="min-h-screen bg-slate-100 text-ink pt-[clamp(112px,9vw,150px)] pb-[calc(var(--sec)*.6)] justify-center items-center">
      <div class="wrap lg:w-[90vw]">

        <!-- Header Section -->
      <div class="mb-[clamp(28px,3.5vw,48px)]">
        <div class="flex items-center gap-3 mb-3">
          <div class="grid place-items-center size-9 rounded-full bg-rose-50 text-rose-600 border border-rose-100">
            <Icon name="fa6-solid:heart" class="text-[16px]" aria-hidden="true" />
          </div>
          <h1 class="flex items-center gap-3 text-ink text-[clamp(1.75rem,1.1rem+1.9vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1]">
            <Icon name="fa6-solid:heart" class="text-rose-600 text-[0.8em] shrink-0" aria-hidden="true" />
            Favourite Listings
          </h1>
        </div>
        <p class="mt-3 max-w-[60ch] text-dim text-[length:var(--fs-sm)] leading-relaxed">{{ listings.length }} favourite listings</p>
        <div class="h-px bg-line mt-5"></div>
      </div>

        <div v-if="error" class="flex flex-col justify-center items-center text-center py-[clamp(64px,8vw,120px)]">
          <img src="/assets/noFavourites.webp" alt="No Favourites" class="scale-[0.6] md:scale-[0.7] opacity-70" />
          <p class="text-center mt-[-65px] font-medium text-rose-700 mx-auto inline-flex items-center gap-2">
            <Icon name="fa6-solid:heart-crack" class="text-rose-600 text-[1.1em]" aria-hidden="true" />
            You Have no favourite Listings
          </p>
        </div>

        <div v-else>
          <div class="grid gap-[clamp(16px,1.6vw,28px)] mx-auto sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <div
              v-for="listing in listings"
              :key="listing._id"
              @click="navigateToListing(listing._id)"
              class="group overflow-hidden w-full cursor-pointer bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] transition-[border-color,box-shadow] duration-300 hover:border-rose-200 hover:shadow-[0_2px_4px_#0000000a,0_14px_32px_-12px_#00000024]"
            >
              <img
                :src="listing.images.coverPicture || 'https://via.placeholder.com/300'"
                :alt="listing.name"
                loading="lazy"
                class="h-[220px] sm:h-[280px] md:h-[220px] w-full object-cover bg-ph transition-[scale] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]"
              />
              <div class="p-4 sm:p-5">
                <h2 class="font-medium text-[1.0625rem] text-ink">{{ listing.name }}</h2>
                <p class="text-dim">{{ listing.property_type }}</p>
                <p class="text-dim">Bedrooms: {{ listing.bedrooms }}</p>
                <p class="font-medium text-ink text-[1.0625rem]">${{ listing.price }} / night</p>
              </div>
            </div>
          </div>
  
          <div v-if="currentPage < totalPages" class="text-center mt-[clamp(32px,4vw,56px)]">
            <button
              @click="handleShowMore"
              :disabled="loading"
              class="btn bg-card text-ink border border-line hover:border-ink hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ loading ? 'Loading...' : 'Show More' }}
              <Icon name="fa6-solid:arrow-down" class="text-[14px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { ref, onMounted } from 'vue';
  import axios from 'axios'; 
  
  export default {
    setup() {
      const listings = ref([]);
      const currentPage = ref(1);
      const totalPages = ref(0);
      const loading = ref(false);
      const error = ref('');
  
      const fetchListings = async () => {
        try {
          loading.value = true;
          error.value = '';
          const token = localStorage.getItem('token');
          const response = await axios.get(
            `${useRuntimeConfig().public.apiBase}/air-bnb/profile/guest-favourites?page=${currentPage.value}`,
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
  
          if (currentPage.value === 1) {
            listings.value = response.data.listings;
          } else {
            listings.value = [...listings.value, ...response.data.listings];
          }
  
          totalPages.value = response.data.totalPages;
        } catch (err) {
          error.value = 'Failed to fetch favorite listings. Please try again.';
          console.error(err.response?.data || err.message);
        } finally {
          loading.value = false;
        }
      };
  
      const handleShowMore = () => {
        if (currentPage.value < totalPages.value) {
          currentPage.value++;
          fetchListings();
        }
      };
  
      const navigateToListing = (id) => {
        // Use Nuxt navigateTo for programmatic navigation
        navigateTo(`/listing/${id}`);
      };
  
      onMounted(() => {
        window.scrollTo(0, 0);
        fetchListings();
      });
  
      return {
        listings,
        currentPage,
        totalPages,
        loading,
        error, 
        handleShowMore,
        navigateToListing,
      };
    },
  };
  </script>
   