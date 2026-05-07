<template>
    <div>
        <div v-if="loading" class="flex justify-center items-center min-h-screen">
<Loader/>
        </div>

        <div v-else-if="error" class="bg-slate-100 pt-[clamp(112px,9vw,150px)] min-h-screen pb-[calc(var(--sec)*.6)] flex justify-center items-center">
            <div class="wrap lg:w-[90vw]">
                <h3 class="flex items-center gap-3 text-ink text-[clamp(1.75rem,1.1rem+1.9vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1]">
                    <Icon name="fa6-solid:building" class="text-rose-600 text-[0.8em] shrink-0" aria-hidden="true" />
                    Your Property Listings
                </h3>
                <div class="h-px bg-line mt-5 mb-[clamp(28px,3.5vw,48px)]"></div>
                <div class="flex flex-col space-y-[15px]">
                    <div
                        class="w-full flex flex-col items-center text-center gap-4 py-[clamp(64px,8vw,120px)]">
                        <img src="/assets/noReservations.webp" alt="No Reservations" class="scale-[0.4]" />
                        <p class="inline-flex items-center gap-2 max-w-[44ch] text-dim text-[length:var(--fs-sm)] leading-relaxed text-center">
                            <Icon name="fa6-solid:inbox" class="text-rose-600 text-[1.25em] shrink-0" aria-hidden="true" />
                            You haven't made any listings.
                        </p>
                    </div>
                </div>
            </div>
        </div>

        <div v-else class="bg-slate-100 pt-[clamp(112px,9vw,150px)] pb-[calc(var(--sec)*.6)] min-h-screen justify-center items-center">
            <div class="wrap lg:w-[90vw]">
                <h3 class="flex items-center gap-3 text-ink text-[clamp(1.75rem,1.1rem+1.9vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1]">
                    <Icon name="fa6-solid:building" class="text-rose-600 text-[0.8em] shrink-0" aria-hidden="true" />
                    Your Property Listings
                </h3>
                <div class="h-px bg-line mt-5 mb-[clamp(28px,3.5vw,48px)]"></div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-[clamp(16px,1.6vw,28px)]">
                    <div v-for="listing in listings" :key="listing._id"
                        class="bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] px-[clamp(20px,2vw,32px)] py-[clamp(20px,2vw,32px)] relative">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center">
                                <img :src="listing.images.placePicture" alt="Listing Image" class="size-14 rounded-[14px] object-cover border border-line" />
                                <p class="ml-[8px]">
                                    <span class="text-[1.0625rem] font-medium text-ink">{{ listing.name.slice(0, 18) }}{{ listing.name.length > 18 && "..." }}</span><br />
                                    <span class="inline-flex items-center gap-1.5 text-[length:var(--fs-xs)] leading-relaxed text-dim"><Icon name="fa6-solid:location-dot" class="text-[12px]" aria-hidden="true" />{{ listing.address.suburb }}, {{listing.address.country }}</span>
                                </p>
                            </div>
                            <button @click="handleDeleteClick(listing._id)" aria-label="Delete listing"
                                class="absolute top-3 right-3 inline-grid place-items-center size-11 rounded-full text-red-700 hover:bg-red-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                                <Icon name="fa6-solid:trash-can" class="text-[18px]" aria-hidden="true" />
                            </button>
                            <button @click="navigateToEdit(listing._id)" aria-label="Edit listing"
                                class="absolute top-3 right-[60px] inline-grid place-items-center size-11 rounded-full text-dim hover:text-ink hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                                <Icon name="fa6-solid:pen-to-square" class="text-[16px]" aria-hidden="true" />
                            </button>
                        </div>
                        <div class="h-px bg-line w-full mt-4"></div>
                        <p class="text-[length:var(--fs-xs)] break-words mt-1 text-dim leading-relaxed">{{ listing.summary.slice(0, 150) }}
                        </p>
                        <p class="mt-3 text-[length:var(--fs-sm)] text-ink font-medium tabular-nums inline-flex items-center gap-1.5"><Icon name="fa6-solid:tag" class="text-dim text-[12px]" aria-hidden="true" />${{ listing.price }} /night</p>
                    </div>
                </div>

                <div v-if="!listings.length" class="flex flex-col items-center text-center gap-4 py-[clamp(64px,8vw,120px)] text-dim text-[length:var(--fs-sm)] leading-relaxed">
                    <Icon name="fa6-solid:inbox" class="text-rose-600 text-[40px]" aria-hidden="true" />
                    You have no hosted listings.
                </div>

                <div v-if="showModal"
                    class="fixed inset-0 flex items-center justify-center bg-ink/50 backdrop-blur-xs z-50">
                    <div class="bg-card rounded-[var(--r-lg)] border border-line shadow-[0_24px_64px_-24px_#00000040] p-[clamp(20px,2.4vw,36px)] w-[min(100%_-_2rem,26rem)]">
                        <h3 class="flex items-center gap-2.5 text-ink text-[clamp(1.2rem,1rem+.6vw,1.6rem)] font-medium tracking-[-0.02em] leading-tight mb-2">
                            <Icon name="fa6-solid:triangle-exclamation" class="text-red-700 text-[1.05em] shrink-0" aria-hidden="true" />
                            Are you sure?
                        </h3>
                        <p class="mb-8 text-dim leading-relaxed">Are you sure you want to delete this listing?</p>
                        <div class="flex justify-end gap-3 mt-5">
                            <button @click="handleDeleteConfirm"
                                class="btn bg-card text-red-700 border border-red-200 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                                Yes, Delete
                            </button>
                            <button @click="handleDeleteCancel"
                                class="btn bg-card text-ink border border-line hover:border-ink hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';
import Loader from '../../../components/Loaders/Loader.vue';

const router = useRouter();

const listings = ref([]);
const loading = ref(true);
const error = ref('');
const deleteListingId = ref(null);
const showModal = ref(false);

const fetchHostedListings = async () => {
    try {
        const response = await axios.get(
            `${useRuntimeConfig().public.apiBase}/air-bnb/hosting/hosted-listings`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            }
        );
        listings.value = response.data;
    } catch (err) {
        console.error('Error fetching hosted listings:', err);
        error.value = 'Failed to fetch hosted listings.';
    } finally {
        loading.value = false;
    }
};

const handleDeleteClick = (listingId) => {
    deleteListingId.value = listingId;
    showModal.value = true;
};

const handleDeleteConfirm = async () => {
    try {
        await axios.delete(
            `${useRuntimeConfig().public.apiBase}/air-bnb/hosting/delete-listing/${deleteListingId.value}`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            }
        );
        listings.value = listings.value.filter((listing) => listing._id !== deleteListingId.value);
        showModal.value = false;
    } catch (err) {
        console.error('Error deleting listing:', err);
        error.value = 'Failed to delete the listing.';
    }
};

const handleDeleteCancel = () => {
    showModal.value = false;
};

const navigateToEdit = (listingId) => {
    router.push(`/host/host-listings/${listingId}`);
};

onMounted(() => {
    window.scrollTo(0, 0);
    fetchHostedListings();
});
</script>