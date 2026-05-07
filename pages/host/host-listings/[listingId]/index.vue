<template>
  <!-- Loader -->

  <div v-if="isLoading" class="flex items-center justify-center h-screen">
    <Loader/>
  </div>

  <div v-else class="bg-slate-100 flex flex-col justify-center items-center pt-[clamp(112px,9vw,150px)] pb-[calc(var(--sec)*.6)] min-h-screen">
    <div class="wrap lg:w-[90vw] p-[clamp(20px,2.4vw,36px)] bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)]">
      <h3 class="flex items-center justify-center gap-3 text-ink text-[clamp(1.5rem,1rem+1.4vw,2.25rem)] font-medium tracking-[-0.03em] leading-[1.1] mb-[clamp(24px,3vw,40px)]">
        <Icon name="fa6-solid:pen-to-square" class="text-rose-600 text-[0.8em] shrink-0" aria-hidden="true" />
        Edit Property Details Listing
      </h3>
      <div class="w-full h-px bg-line mb-[clamp(24px,3vw,40px)]"></div>
      <form @submit.prevent="handleSubmit" class="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-7">
        <!-- First Column -->
        <div class="space-y-4 md:col-span-1 col-span-3">
          <div class="pt-[18px]">
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:house" class="text-dim text-[14px]" aria-hidden="true" />
              Name
            </label>
            <input type="text" v-model="formData.name" required
              class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700" />
          </div>
          <div>
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:align-left" class="text-dim text-[14px]" aria-hidden="true" />
              Summary
            </label>
            <textarea v-model="formData.summary" required
              class="w-full min-h-32 px-4 py-3 leading-relaxed rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700"></textarea>
          </div>
          <div>
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:building" class="text-dim text-[14px]" aria-hidden="true" />
              Property Type
            </label>
            <input type="text" v-model="formData.property_type" required
              class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700" />
          </div>
        </div>

        <!-- Second Column -->
        <div class="space-y-4 md:col-span-1 col-span-3">
          <div>
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:tag" class="text-dim text-[14px]" aria-hidden="true" />
              Category
            </label>
            <div @click="isModalOpen = true"
              class="mt-2 mb-[27px] inline-flex items-center justify-center h-8 text-[length:var(--fs-sm)] font-medium text-center w-[95px] bg-rose-600 text-white rounded-full hover:bg-rose-700 cursor-pointer">
              {{ formData.category || "Select a category" }}
            </div>
          </div>
          <div>
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:dollar-sign" class="text-dim text-[14px]" aria-hidden="true" />
              Price
            </label>
            <input type="number" v-model="formData.price" required
              class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700" />
          </div>
          <div>
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:bed" class="text-dim text-[14px]" aria-hidden="true" />
              Bedrooms
            </label>
            <input type="number" v-model="formData.bedrooms" required
              class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700" />
          </div>
          <div>
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:bath" class="text-dim text-[14px]" aria-hidden="true" />
              Bathrooms
            </label>
            <input type="number" v-model="formData.bathrooms" required
              class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700" />
          </div>
        </div>

        <!-- Third Column -->
        <div class="space-y-4 md:col-span-1 col-span-3">
          <div>
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:users" class="text-dim text-[14px]" aria-hidden="true" />
              Max Accommodation
            </label>
            <input type="text" v-model="formData.maxGuests" required
              class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700" />
          </div>
          <div>
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:road" class="text-dim text-[14px]" aria-hidden="true" />
              Street
            </label>
            <input type="text" v-model="formData.address.street" required
              class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700" />
          </div>
          <div>
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:map-location-dot" class="text-dim text-[14px]" aria-hidden="true" />
              Suburb
            </label>
            <input type="text" v-model="formData.address.suburb" required
              class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700" />
          </div>
          <div>
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:globe" class="text-dim text-[14px]" aria-hidden="true" />
              Country
            </label>
            <input type="text" v-model="formData.address.country" required
              class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700" />
          </div>
        </div>

        <!-- Amenities -->
        <div class="col-span-3 space-y-4">
          <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
            <Icon name="fa6-solid:circle-plus" class="text-dim text-[14px]" aria-hidden="true" />
            Amenities
          </label>
          <div v-for="(amenity, index) in formData.amenities" :key="index" class="flex items-center space-x-2 mb-2">
            <input type="text" v-model="formData.amenities[index]"
              class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700" />
            <button @click="removeAmenity(index)" type="button" aria-label="Remove amenity"
              class="inline-grid place-items-center size-11 rounded-full text-red-700 hover:bg-red-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
              <Icon name="fa6-solid:xmark" aria-hidden="true" />
            </button>
          </div>
          <button @click="addAmenity" type="button"
            class="btn bg-card text-ink border border-line hover:border-ink hover:bg-white mt-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
            <Icon name="fa6-solid:circle-plus" aria-hidden="true" />
            Add Amenity
          </button>
        </div>

        <div class="col-span-3 space-y-4">
          <!-- Place Picture URL -->
          <div>
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:images" class="text-dim text-[14px]" aria-hidden="true" />
              Place Picture URL
            </label>
            <input type="text" v-model="formData.images.placePicture"
              class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700" />
          </div>

          <!-- Cover Picture URL -->
          <div>
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:images" class="text-dim text-[14px]" aria-hidden="true" />
              Cover Picture URL
            </label>
            <input type="text" v-model="formData.images.coverPicture"
              class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700" />
          </div>

          <!-- Additional Pictures -->
          <p class="mt-[25px]"></p>
          <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
            <Icon name="fa6-solid:images" class="text-dim text-[14px]" aria-hidden="true" />
            Place Other Images
          </label>
          <div v-for="(url, index) in formData.images.additionalPictures" :key="index" class="space-y-2">
            <input type="text" v-model="formData.images.additionalPictures[index]" placeholder="Enter image URL"
              class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 placeholder:text-[14px] transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600" />
          </div>



          <!-- Image Previews -->
          <aside class="col-span-3 space-y-4 space-x-[35px]">
            <h3 class="flex items-center gap-2.5 text-ink text-[clamp(1.2rem,1rem+.6vw,1.6rem)] font-medium tracking-[-0.02em] leading-tight mb-4">
              <Icon name="fa6-solid:images" class="text-rose-600 text-[1.05em] shrink-0" aria-hidden="true" />
              Image Preview
            </h3>
            <div class="md:flex">
              <!-- Preview of Place Picture -->
              <div v-if="formData.images.placePicture" class="mb-4">
                <label class="block text-dim text-[length:var(--fs-xs)] font-medium mb-2">Place Picture Preview</label>
                <img :src="formData.images.placePicture" alt="Place Picture"
                  class="w-[250px] md:w-[150px] h-[160px] md:h-[100px] object-cover rounded-[var(--r-md)] border border-line" />
              </div>

              <!-- Preview of Cover Picture -->
              <div v-if="formData.images.coverPicture" class="mb-4 md:ml-[45px]">
                <label class="block text-dim text-[length:var(--fs-xs)] font-medium mb-2">Cover Picture Preview</label>
                <img :src="formData.images.coverPicture" alt="Cover Picture"
                  class="w-[250px] md:w-[150px] h-[160px] md:h-[100px] object-cover rounded-[var(--r-md)] border border-line" />
              </div>
            </div>

            <!-- Preview of Additional Pictures -->
            <div class="grid grid-cols-1 md:grid-cols-3">
              <template
                v-if="formData.images && formData.images.additionalPictures && formData.images.additionalPictures.length">
                <div v-for="(url, index) in formData.images.additionalPictures" :key="index" class="mb-4">
                  <label class="block text-dim text-[length:var(--fs-xs)] font-medium mb-2">Property Image {{ index + 1 }}'s Preview</label>
                  <img :src="url" alt="Connection Error"
                    class="w-[250px] md:w-[150px] h-[160px] md:h-[100px] object-cover rounded-[var(--r-md)] border border-line" />
                </div>
              </template>
            </div>

          </aside>
        </div>

        <!-- Save Changes -->
        <div class="col-span-3 space-y-4">
          <button type="submit" class="btn btn-dark w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-50 disabled:cursor-not-allowed">
            <Icon name="fa6-solid:check" aria-hidden="true" />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios';
import Loader from '@/components/Loaders/Loader.vue';

export default {
  components: {
        Loader,
    },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const isModalOpen = ref(false);
    const isLoading = ref(true);
    const formData = ref({
      name: '',
      summary: '',
      property_type: '',
      bedrooms: 0,
      bathrooms: 0,
      price: 0,
      maxGuests: '',
      address: { street: '', suburb: '', country: '' },
      amenities: [],
      category: '',
      images: {
        additionalPictures: [], // Ensures an empty array exists
      },
    });

    const fetchListingDetails = async () => {
      try {
        const token = localStorage.getItem('token');
        const { data } = await axios.get(
          `${useRuntimeConfig().public.apiBase}/air-bnb/home/listings/${route.params.listingId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        //console.log(data.listing);
        Object.assign(formData.value, data.listing);
      }
      catch (error) {
        console.error('Error fetching listing:', error);
      }
      finally {
        isLoading.value = false; // Stop the loader once data is fetched
      }
    };

    const addAmenity = () => {
      formData.value.amenities.push('');
    };

    const removeAmenity = (index) => {
      formData.value.amenities.splice(index, 1);
    };

    const handleSubmit = async () => {
      try {
        const token = localStorage.getItem('token');
        await axios.put(
          `${useRuntimeConfig().public.apiBase}/air-bnb/hosting/update-listing/${route.params.listingId}`,
          formData.value,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        alert('Listing updated successfully!');
        router.push('/host/host-listings');
      }
      catch (error) {
        console.error('Error updating listing:', error);
      }
    };

    onMounted(fetchListingDetails);
    return { formData, isModalOpen, isLoading, addAmenity, removeAmenity, handleSubmit };
  },

};
</script>
