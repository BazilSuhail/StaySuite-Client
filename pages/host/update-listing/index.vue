<template>
    <div class="bg-slate-100 flex flex-col justify-center items-center pt-[clamp(112px,9vw,150px)] pb-[calc(var(--sec)*.6)] min-h-screen">
      <div class="wrap lg:w-[90vw] p-[clamp(20px,2.4vw,36px)] bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)]">
        <h3 class="flex items-center justify-center gap-3 text-ink text-[clamp(1.5rem,1rem+1.4vw,2.25rem)] font-medium tracking-[-0.03em] leading-[1.1] mb-[clamp(24px,3vw,40px)]">
          <Icon name="fa6-solid:pen-to-square" class="text-rose-600 text-[0.8em] shrink-0" aria-hidden="true" />
          Edit Property Details Listing
        </h3>
        <form @submit.prevent="handleSubmit" class="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-7">
          <!-- First Column -->
          <div class="space-y-4 md:col-span-1 col-span-3">
            <div class="pt-[18px]">
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
                <Icon name="fa6-solid:house" class="text-dim text-[14px]" aria-hidden="true" />
                Name
              </label>
              <input
                type="text"
                v-model="formData.name"
                required
                class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700"
              />
            </div>
            <div>
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
                <Icon name="fa6-solid:align-left" class="text-dim text-[14px]" aria-hidden="true" />
                Summary
              </label>
              <textarea
                v-model="formData.summary"
                required
                class="w-full min-h-32 px-4 py-3 leading-relaxed rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700"
              ></textarea>
            </div>
            <div>
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
                <Icon name="fa6-solid:building" class="text-dim text-[14px]" aria-hidden="true" />
                Property Type
              </label>
              <input
                type="text"
                v-model="formData.property_type"
                required
                class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700"
              />
            </div>
          </div>
  
          <!-- Second Column -->
          <div class="space-y-4 md:col-span-1 col-span-3">
            <div>
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
                <Icon name="fa6-solid:tag" class="text-dim text-[14px]" aria-hidden="true" />
                Category
              </label>
              <div
                @click="isModalOpen = true"
                class="mt-2 mb-[27px] inline-flex items-center justify-center h-8 text-[length:var(--fs-sm)] font-medium text-center w-[95px] bg-rose-600 text-white rounded-full hover:bg-rose-700 cursor-pointer"
              >
                {{ formData.category || "Select a category" }}
              </div>
            </div>
            <div>
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
                <Icon name="fa6-solid:dollar-sign" class="text-dim text-[14px]" aria-hidden="true" />
                Price
              </label>
              <input
                type="number"
                v-model="formData.price"
                required
                class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700"
              />
            </div>
            <div>
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
                <Icon name="fa6-solid:bed" class="text-dim text-[14px]" aria-hidden="true" />
                Bedrooms
              </label>
              <input
                type="number"
                v-model="formData.bedrooms"
                required
                class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700"
              />
            </div>
            <div>
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
                <Icon name="fa6-solid:bath" class="text-dim text-[14px]" aria-hidden="true" />
                Bathrooms
              </label>
              <input
                type="number"
                v-model="formData.bathrooms"
                required
                class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700"
              />
            </div>
          </div>
  
          <!-- Third Column -->
          <div class="space-y-4 md:col-span-1 col-span-3">
            <div>
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
                <Icon name="fa6-solid:users" class="text-dim text-[14px]" aria-hidden="true" />
                Max Accommodation
              </label>
              <input
                type="text"
                v-model="formData.maxGuests"
                required
                class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700"
              />
            </div>
            <div>
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
                <Icon name="fa6-solid:road" class="text-dim text-[14px]" aria-hidden="true" />
                Street
              </label>
              <input
                type="text"
                v-model="formData.address.street"
                required
                class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700"
              />
            </div>
            <div>
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
                <Icon name="fa6-solid:map-location-dot" class="text-dim text-[14px]" aria-hidden="true" />
                Suburb
              </label>
              <input
                type="text"
                v-model="formData.address.suburb"
                required
                class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700"
              />
            </div>
            <div>
              <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
                <Icon name="fa6-solid:globe" class="text-dim text-[14px]" aria-hidden="true" />
                Country
              </label>
              <input
                type="text"
                v-model="formData.address.country"
                required
                class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700"
              />
            </div>
          </div>
  
          <!-- Amenities -->
          <div class="col-span-3 space-y-4">
            <label class="inline-flex items-center gap-2 mb-2 text-ink text-[length:var(--fs-xs)] font-medium">
              <Icon name="fa6-solid:circle-plus" class="text-dim text-[14px]" aria-hidden="true" />
              Amenities
            </label>
            <div v-for="(amenity, index) in formData.amenities" :key="index" class="flex items-center space-x-2 mb-2">
              <input
                type="text"
                v-model="formData.amenities[index]"
                class="w-full h-12 px-4 rounded-[14px] bg-card border border-line text-ink text-[length:var(--fs-sm)] placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus-visible:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 aria-[invalid=true]:border-red-700"
              />
              <button @click="removeAmenity(index)" type="button" aria-label="Remove amenity"
                class="inline-grid place-items-center size-11 rounded-full text-red-700 hover:bg-red-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                <Icon name="fa6-solid:xmark" aria-hidden="true" />
              </button>
            </div>
            <button @click="addAmenity" type="button" class="btn bg-card text-ink border border-line hover:border-ink hover:bg-white mt-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
              <Icon name="fa6-solid:circle-plus" aria-hidden="true" />
              Add Amenity
            </button>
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
  
  export default {
    setup() {
      const route = useRoute();
      const router = useRouter();
      const isModalOpen = ref(false);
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
      });
  
      const fetchListingDetails = async () => {
        try {
          const token = localStorage.getItem('token');
          const { data } = await axios.get(`${useRuntimeConfig().public.apiBase}/listing/${route.params.id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          Object.assign(formData.value, data);
        } catch (error) {
          console.error('Error fetching listing:', error);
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
            `${useRuntimeConfig().public.apiBase}/listing/update/${route.params.id}`,
            formData.value,
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          alert('Listing updated successfully!');
          router.push('/listings');
        } catch (error) {
          console.error('Error updating listing:', error);
        }
      };
  
      onMounted(fetchListingDetails);
  
      return { formData, isModalOpen, addAmenity, removeAmenity, handleSubmit };
    },
  };
  </script>
  