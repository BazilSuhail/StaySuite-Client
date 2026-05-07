<template>
    <div class="min-h-screen mt-[75px] md:mt-[85px] bg-slate-100 text-ink">
        <!-- Header Section -->
        <div v-if="results.length > 0" class="wrap lg:w-[90vw] pt-[clamp(28px,3vw,48px)] pb-6 border-b border-line">
            <div class="flex items-center gap-2">
                <Icon name="fa6-solid:sliders" class="text-rose-600 text-[20px]" aria-hidden="true" />
                <h2 class="text-[16px] md:text-[20px] font-medium text-ink">
                    Filtered Results
                </h2>
                <span class="text-[length:var(--fs-xs)] font-medium text-dim ml-auto">{{ results.length }} properties found</span>
            </div>
        </div>

        <!-- No Results Found -->
        <div
            v-if="results.length === 0"
            class="w-full flex flex-col items-center text-center gap-4 py-[clamp(64px,8vw,120px)]"
        >
            <div class="mb-[30px]">
                <div class="grid place-items-center size-20 rounded-full bg-rose-50 border border-rose-100 mx-auto">
                    <Icon name="fa6-solid:filter" class="text-rose-600 text-[32px]" aria-hidden="true" />
                </div>
            </div>
            <h3 class="text-ink text-[1.5rem] font-medium tracking-[-0.02em]">No results found</h3>
            <p class="max-w-[44ch] text-dim text-[length:var(--fs-sm)] leading-relaxed">
                No listings match your current filters. Try adjusting your search criteria.
            </p>
            <router-link
                to="/listing/search-listing"
                class="btn bg-card text-ink border border-line hover:border-ink hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
            >
                <Icon name="fa6-solid:arrow-left" class="text-[14px]" aria-hidden="true" />
                Back to Listings
            </router-link>
        </div>

        <!-- Listings Grid -->
        <div
            v-else
            class="wrap lg:w-[90vw] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-[clamp(16px,1.6vw,28px)] pt-8 pb-[calc(var(--sec)*.5)]"
        >
            <div
                v-for="listing in results"
                :key="listing._id"
                @click="goToListing(listing._id)"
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
                                {{ listing.property_type || listing.type }}
                            </p>
                            <div class="inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-rose-50 text-rose-700 border border-rose-100 text-[length:var(--fs-xs)] font-medium whitespace-nowrap">
                                <Icon name="fa6-solid:tag" class="text-[11px]" aria-hidden="true" />
                                {{ listing.category.substring(0, 8) }}
                            </div>
                        </div>
                        
                        <h2 class="font-medium text-[15px] text-ink leading-snug line-clamp-2 mb-2">
                            {{ listing.name }}
                        </h2>

                        <!-- Location -->
                        <p class="text-dim text-[length:var(--fs-xs)] font-medium flex items-center gap-1">
                            <Icon name="fa6-solid:location-dot" class="text-dim text-[11px] shrink-0" aria-hidden="true" />
                            <span class="truncate">{{ listing.address.suburb }}, {{ listing.address.country }}</span>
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
    </div>
</template>

<script>
import axios from "axios";
import { useRouter } from "vue-router";
import { useSearchStore } from "@/store/search.js";

export default {
    data() {
        return {
            results: [],
            favorites: [],
        };
    },
    setup() {
        const search = useSearchStore();
        const router = useRouter();
        return { search, router };
    },
    mounted() {
        this.loadFavorites();
        this.fetchListings();
    },
    methods: {
        async fetchListings() {
            try {
                const response = await axios.post(
                    `${useRuntimeConfig().public.apiBase}/air-bnb/home/filtered-listings`,
                    this.search.filters
                );
                this.results = response.data;
            } catch (error) {
                console.error("Error fetching listings:", error);
            }
        },
        goToListing(listingId) {
            this.router.push(`/listing/${listingId}`);
        },
        loadFavorites() {
            const saved = localStorage.getItem('favorites');
            if (saved) {
                try {
                    this.favorites = JSON.parse(saved);
                } catch (e) {
                    this.favorites = [];
                }
            }
        },
        isFavored(listingId) {
            return this.favorites.includes(listingId);
        },
        toggleFavorite(listingId) {
            const index = this.favorites.indexOf(listingId);
            if (index > -1) {
                this.favorites.splice(index, 1);
            } else {
                this.favorites.push(listingId);
            }
            localStorage.setItem('favorites', JSON.stringify(this.favorites));
        },
    },
};
</script>
