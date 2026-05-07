<template>
  <div class="min-h-screen mt-[75px] md:mt-[85px] bg-slate-100 text-ink">
    <!-- Category Selection -->
    <CategoryList
      :selectedCategory="category"
      @update:category="updateCategory"
    />

    <!-- Header Section -->
    <div v-if="listings.length > 0 && !loading" class="wrap lg:w-[90vw] pt-[clamp(28px,3vw,48px)] pb-6 border-b border-line">
      <div class="flex items-center gap-2">
        <Icon name="fa6-solid:house-chimney" class="text-rose-600 text-[20px] mb-0.75" aria-hidden="true" />
        <h2 class="text-[16px] md:text-[20px] font-medium text-ink">
          Explore Stays
        </h2>
        <span class="text-[length:var(--fs-xs)] font-medium text-dim ml-auto">{{ listings.length }} properties available</span>
      </div>
    </div>

    <!-- Listings Loading -->
    <div v-if="loading" class="wrap lg:w-[90vw] pt-[clamp(28px,3vw,48px)] pb-6 space-y-8">
  <div class="flex items-center gap-2">
        <Icon name="fa6-solid:house-chimney" class="text-rose-600 text-[20px] mb-0.75" aria-hidden="true" />
        <h2 class="text-[16px] md:text-[20px] font-medium text-ink">
          Explore Stays
        </h2>
        <span class="text-[length:var(--fs-xs)] font-medium text-dim ml-auto">{{ listings.length }} properties available</span>
      </div>

      <ListingsLoader/>
        <ListingsLoader/>
        <ListingsLoader/>
    </div>

    <!-- Listings Grid -->
    <div
      v-else
      class="wrap lg:w-[90vw] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-[clamp(16px,1.6vw,28px)] pt-8 pb-[calc(var(--sec)*.5)]"
    >
      <div
        v-for="listing in listings"
        :key="listing._id"
        @click="navigateToListing(listing._id)"
        class="group overflow-hidden p-0 cursor-pointer rounded-[var(--r-md)] bg-card border border-line shadow-[var(--shadow)] hover:border-rose-200 hover:shadow-[0_2px_4px_#0000000a,0_14px_32px_-12px_#00000024] transition-[border-color,box-shadow] duration-300"
      >
        <!-- Image Container with Overlay -->
        <div class="relative overflow-hidden h-[260px] sm:h-[240px] lg:h-[200px] xl:h-[220px] bg-ph">
          <img
            :src="listing.images.placePicture || 'https://via.placeholder.com/300'"
            :alt="listing.name"
            loading="lazy"
            class="w-full h-full object-cover transition-[scale] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]"
          />
          
          <!-- Gradient Overlay -->
          <div class="absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          <!-- Favorite Button -->
          <button 
            @click.stop="toggleFavorite(listing._id)"
            :aria-label="isFavored(listing._id) ? 'Remove from favourites' : 'Add to favourites'"
            class="absolute top-3 right-3 size-11 rounded-full bg-white/95 backdrop-blur-xs grid place-items-center text-ink border border-white/60 shadow-[var(--shadow)] hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
            <Icon name="fa6-solid:heart" class="text-[16px]" :class="isFavored(listing._id) ? 'text-rose-600' : 'text-gray-400'" />
          </button>

          <!-- Rating Badge -->
          <div v-if="listing.rating > 0" class="absolute bottom-3 left-3 inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-white/95 backdrop-blur-xs text-ink border border-white/60 shadow-[var(--shadow)] text-[length:var(--fs-xs)] font-medium whitespace-nowrap">
            <Icon name="fa6-solid:star" class="text-yellow-400 text-[13px]" aria-hidden="true" />
            <span class="text-[length:var(--fs-xs)] font-medium text-ink">{{ listing.rating }}</span>
          </div>
        </div>

        <!-- Content -->
        <div class="p-4 h-[160px] sm:h-[168px] flex flex-col justify-between">

          <!-- Property Type and Location Row -->
          <div>
            <div class="flex items-center justify-between mb-3">
              <p class="text-rose-700 font-medium text-[length:var(--fs-xs)] uppercase tracking-wide flex items-center gap-1">
                <Icon name="fa6-solid:door-open" class="text-[12px]" aria-hidden="true" />
                {{ listing.property_type }}
              </p>
              <div class="inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-rose-50 text-rose-700 border border-rose-100 text-[length:var(--fs-xs)] font-medium whitespace-nowrap">
                <Icon :name="getCategoryIcon(listing.category)" class="text-[11px]" aria-hidden="true" />
                {{ listing.category.substring(0, 8) }}
              </div>
            </div>
            
            <h2 class="font-medium text-[15px] text-ink leading-snug line-clamp-2 mb-2">
              {{ listing.name }}
            </h2>

            <!-- Location with slicing -->
            <p class="text-dim text-[length:var(--fs-xs)] font-medium flex items-center gap-1">
              <Icon name="fa6-solid:location-dot" class="text-dim text-[11px] shrink-0" aria-hidden="true" />
              <span class="truncate">{{ truncateLocation(listing.address.suburb + ', ' + listing.address.country, 30) }}</span>
            </p>
          </div>

          <!-- Price -->
          <div class="flex items-baseline justify-between pt-3 border-t border-line">
            <div>
              <span class="text-[16px] font-medium text-ink tabular-nums">${{ listing.price }}</span>
              <span class="text-dim text-[length:var(--fs-xs)] font-medium">/night</span>
            </div>
            <Icon name="fa6-solid:arrow-right" class="text-rose-600 text-[13px] group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>

    <!-- No Listings Found -->
    <div
      v-if="listings.length === 0 && !loading"
      class="w-full flex flex-col items-center text-center gap-4 py-[clamp(64px,8vw,120px)]"
    >
      <div class="mb-[30px]">
        <div class="grid place-items-center size-20 rounded-full bg-rose-50 border border-rose-100 mx-auto">
          <Icon name="fa6-solid:magnifying-glass" class="text-rose-600 text-[32px]" aria-hidden="true" />
        </div>
      </div>
      <h3 class="text-ink text-[1.5rem] font-medium tracking-[-0.02em]">No listings found</h3>
      <p class="max-w-[44ch] text-dim text-[length:var(--fs-sm)] leading-relaxed">
        Try adjusting your filters or explore other categories
      </p>
      <button
        @click="category = 'All'; updateCategory('All')"
        class="btn btn-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Icon name="fa6-solid:rotate-right" class="text-[14px]" aria-hidden="true" />
        Reset Filters
      </button>
    </div>

    <!-- Load More Button -->
    <div v-if="hasMore && !loading" class="flex justify-center py-[30px]">
      <button
        @click="loadMore"
        class="btn bg-card text-ink border border-line hover:border-ink hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-50 disabled:cursor-not-allowed"
        :disabled="loading"
      >
        <Icon name="fa6-solid:arrow-down" class="text-[14px]" aria-hidden="true" />
        {{ loading ? 'Loading...' : 'Show More Stays' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import CategoryList from '@/components/CategoryList.vue';   
import ListingsLoader from '@/components/Loaders/ListingsLoader.vue'; 
 
useHead({
  title: 'StaySuite - Explore Stays', 
});

const router = useRouter();

const listings = ref([]);
const currentPage = ref(1);
const hasMore = ref(true);
const loading = ref(false);
const category = ref('All');
const favorites = ref([]);

const getCategoryIcon = (categoryName) => {
  const iconMap = {
    'Entire Place': 'fa6-solid:house',
    'Private Room': 'fa6-solid:door-open',
    'Shared Room': 'fa6-solid:users',
    'Apartment': 'fa6-solid:building',
    'Villa': 'fa6-solid:tree',
    'Cottage': 'fa6-solid:hippo',
    'Beach': 'fa6-solid:water',
    'Mountains': 'fa6-solid:mountain',
    'City': 'fa6-solid:city',
  };
  return iconMap[categoryName] || 'fa6-solid:star';
};

const truncateLocation = (text, maxLength) => {
  if (text.length > maxLength) {
    return text.slice(0, maxLength) + '...';
  }
  return text;
};

const isFavored = (listingId) => {
  return favorites.value.includes(listingId);
};

const toggleFavorite = (listingId) => {
  const index = favorites.value.indexOf(listingId);
  if (index > -1) {
    favorites.value.splice(index, 1);
  } else {
    favorites.value.push(listingId);
  }
  localStorage.setItem('favorites', JSON.stringify(favorites.value));
};

const fetchListings = async (page, category) => {
  loading.value = true;
  try {
    const response = await axios.get(
      `${useRuntimeConfig().public.apiBase}/air-bnb/home/listings`,
      {
        params: { page, limit: 10, category },
      }
    );
    if (page === 1) {
      listings.value = response.data.listings;
    } else {
      listings.value = [...listings.value, ...response.data.listings];
    }
    hasMore.value = page < response.data.totalPages;
  } catch (error) {
    console.error('Failed to fetch listings:', error);
  } finally {
    loading.value = false;
  }
};

const updateCategory = (newCategory) => {
  category.value = newCategory;
  currentPage.value = 1;
  fetchListings(currentPage.value, category.value);
};

const loadMore = () => {
  if (hasMore.value) {
    currentPage.value++;
    fetchListings(currentPage.value, category.value);
  }
};

const navigateToListing = (id) => {
  router.push(`/listing/${id}`);
};

onMounted(() => {
  const saved = localStorage.getItem('favorites');
  if (saved) {
    try {
      favorites.value = JSON.parse(saved);
    } catch (e) {
      favorites.value = [];
    }
  }
  fetchListings(currentPage.value, category.value);
});
</script>