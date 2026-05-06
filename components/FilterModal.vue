<template>
  <!-- Backdrop: Mobile + Desktop with blur, animated with vue-motion -->
  <div 
    v-motion="backdropAnimation"
    class="fixed inset-0 z-[999] bg-black/60 backdrop-blur-[5px]"
    @click.self="closeModal">
  </div>

  <!-- Modal: Desktop slides right-to-left, Mobile slides bottom-to-top -->
  <div class="fixed inset-0 z-[1000] pointer-events-none flex md:items-start md:justify-end items-end justify-center">
    <!-- Desktop Modal -->
    <div 
      v-if="isDesktop"
      :class="`bg-white h-[calc(100%-2rem)] my-4 mr-4 overflow-y-auto no-scrollbar rounded-2xl w-[500px] px-6 pt-6 shadow-2xl pointer-events-auto`"
      ref="desktopPanel"
    >
      <div class="flex justify-between items-center border-b pb-4">
        <h2 class="text-lg font-semibold">Filters</h2>
        <button @click="closeModal" class="text-gray-500 mt-[-15px] hover:text-black text-[28px]">&times;</button>
      </div>

      <div class="mt-4">
        <div class="mb-[10px] pl-[6px] flex items-center gap-2 border-[2px] border-gray-300 py-[4px] rounded-[12px]">
          <Icon name="fa6-solid:magnifying-glass" class="text-gray-400 text-[14px] ml-1" />
          <input type="text" placeholder="Search by title" v-model="title"
            class="outline-hidden py-1.5 pr-3 text-[14px] w-full" />
        </div>

        <div class="mb-6 grid grid-cols-2 gap-2">
          <input type="text" placeholder="Enter Country Name" v-model="country"
            class="px-3 py-2.5 text-[13px] outline-hidden border-[2px] border-gray-300 rounded-[12px]" />
          <input type="text" placeholder="Enter Suburb of Country (optional*)" v-model="suburb"
            class="px-3 py-2.5 text-[13px] outline-hidden border-[2px] border-gray-300 rounded-[12px]" />
        </div>

        <div class="mb-[45px]">
          <h3 class="font-medium">Price Range</h3>
          <p class="text-[12px] mb-[15px] text-gray-500">Nightly prices before fees and taxes</p>
          <div class="xl:pl-[12px] flex items-end gap-[2px] h-[90px] w-full mb-2">
            <div v-for="(h, index) in heights" :key="index" class="flex-1 rounded-t-sm"
              :class="isInRange(index) ? 'bg-pink-500' : 'bg-gray-300'" :style="{ height: `${h}%` }"></div>
          </div>
          <div class="flex justify-between mt-2">
            <span>${{ minPrice }}</span>
            <span>${{ maxPrice }}{{ maxPrice >= 250 ? '+' : '' }}</span>
          </div>
          <PriceRange class="mt-6" v-model:min="minPrice" v-model:max="maxPrice" />
        </div>

        <div class="pt-[15px] mb-6 border-t-[2px] border-gray-300 border-b-[2px] pb-[28px]">
          <h3 class="font-medium">Beds and Bathrooms</h3>
          <div class="flex justify-between items-center mt-2">
            <span>Beds</span>
            <div class="flex items-center">
              <button
                class="w-[25px] h-[25px] text-[19px] border rounded-full shadow-md text-gray-700 hover:text-black"
                @click="beds = Math.max(0, beds - 1)">
                <p class="mt-[-4px]">-</p>
              </button>
              <span class="px-4">{{ beds }}</span>
              <button
                class="w-[25px] h-[25px] text-[19px] border rounded-full shadow-md text-gray-700 hover:text-black"
                @click="beds++">
                <p class="mt-[-4px]">+</p>
              </button>
            </div>
          </div>

          <div class="flex justify-between items-center mt-2">
            <span>Bathrooms</span>
            <div class="flex items-center">
              <button
                class="w-[25px] h-[25px] text-[19px] border rounded-full shadow-md text-gray-700 hover:text-black"
                @click="bathrooms = Math.max(0, bathrooms - 1)">
                <p class="mt-[-4px]">-</p>
              </button>
              <span class="px-4">{{ bathrooms }}</span>
              <button
                class="w-[25px] h-[25px] text-[19px] pt-[-15px] border rounded-full shadow-md text-gray-700 hover:text-black"
                @click="bathrooms++">
                <p class="mt-[-4px]">+</p>
              </button>
            </div>
          </div>
        </div>

        <div class="mb-6">
          <h3 class="font-medium mb-3">Property Type</h3>
          <div class="grid grid-cols-4 gap-1.5">
            <button v-for="item in categories" :key="item.name" type="button" @click="category = item.name"
              :class="['flex flex-col items-center justify-center px-1 py-2 border-2 rounded-xl transition duration-200', category === item.name ? 'border-rose-500 bg-rose-50 text-rose-700' : 'border-gray-200 bg-white text-gray-800 hover:border-rose-300']">
              <Icon :name="item.icon" class="text-[18px] text-rose-600 mb-1" />
              <span class="text-center text-[10px] font-[500] leading-tight">{{ item.name }}</span>
            </button>
          </div>
        </div>
      </div>

      <div class="flex justify-between items-center mt-6 mb-[18px]">
        <button class="text-gray-700 underline hover:text-black" @click="resetFilters"><Icon name="fa6-solid:rotate-left" class="mr-1 align-[-2px]" />Clear all</button>
        <button
          class="bg-rose-700 flex items-center text-white font-[600] px-[15px] py-[3px] rounded-[20px] hover:bg-rose-900 duration-200"
          @click="logValues">
          <Icon name="material-symbols-light:search" class="text-[17px] mt-[3px] mr-[3px]" />
          <span class="text-[14px]">Search</span>
        </button>
      </div>
    </div>

    <!-- Mobile Modal -->
    <div 
      v-else
      :class="`bg-white w-[99%] sm:w-11/12 max-w-[550px] sm:pb-6 pb-[150px] sm:mb-[-100px] mb-[-150px] px-6 pt-6 shadow-lg rounded-lg pointer-events-auto`"
      v-motion="mobileAnimation"
    > 
        <div class="flex justify-between items-center border-b pb-4">
          <h2 class="text-lg font-semibold">Filters</h2>
          <button @click="closeModal" class="text-gray-500 mt-[-15px] hover:text-black text-[28px]">&times;</button>
        </div>

        <div class="mt-4">
          <div class="mb-[10px] pl-[6px] flex items-center gap-2 border-[2px] border-gray-300 py-[4px] rounded-[12px]">
          <Icon name="fa6-solid:magnifying-glass" class="text-gray-400 text-[14px] ml-1" />
            <input type="text" placeholder="Search by title" v-model="title"
              class="outline-hidden py-1.5 pr-3 text-[14px] w-full" />
          </div>

          <div class="mb-6 grid grid-cols-2 gap-2">
            <input type="text" placeholder="Enter Country Name" v-model="country"
              class="px-3 py-2.5 text-[13px] outline-hidden border-[2px] border-gray-300 rounded-[12px]" />
            <input type="text" placeholder="Enter Suburb of Country (optional*)" v-model="suburb"
              class="px-3 py-2.5 text-[13px] outline-hidden border-[2px] border-gray-300 rounded-[12px]" />
          </div>

          <div class="mb-[65px]">
            <h3 class="font-medium">Price Range</h3>
            <p class="text-[12px] mb-[15px] text-gray-500">Nightly prices before fees and taxes</p>
            <div class="xl:pl-[12px] flex items-end gap-[2px] h-[90px] w-full mb-2">
              <div v-for="(h, index) in heights" :key="index" class="flex-1 rounded-t-sm"
                :class="isInRange(index) ? 'bg-pink-500' : 'bg-gray-300'" :style="{ height: `${h}%` }"></div>
            </div>
            <div class="flex justify-between mt-2">
              <span>${{ minPrice }}</span>
              <span>${{ maxPrice }}{{ maxPrice >= 250 ? '+' : '' }}</span>
            </div>
            <PriceRange class="mt-6" v-model:min="minPrice" v-model:max="maxPrice" />
          </div>

          <div class="pt-[15px] mb-6 border-t-[2px] border-gray-300 border-b-[2px] pb-[28px]">
            <h3 class="font-medium">Beds and Bathrooms</h3>
            <div class="flex justify-between items-center mt-2">
              <span>Beds</span>
              <div class="flex items-center">
                <button
                  class="w-[25px] h-[25px] text-[19px] border rounded-full shadow-md text-gray-700 hover:text-black"
                  @click="beds = Math.max(0, beds - 1)">
                  <p class="mt-[-4px]">-</p>
                </button>
                <span class="px-4">{{ beds }}</span>
                <button
                  class="w-[25px] h-[25px] text-[19px] border rounded-full shadow-md text-gray-700 hover:text-black"
                  @click="beds++">
                  <p class="mt-[-4px]">+</p>
                </button>
              </div>
            </div>

            <div class="flex justify-between items-center mt-2">
              <span>Bathrooms</span>
              <div class="flex items-center">
                <button
                  class="w-[25px] h-[25px] text-[19px] border rounded-full shadow-md text-gray-700 hover:text-black"
                  @click="bathrooms = Math.max(0, bathrooms - 1)">
                  <p class="mt-[-4px]">-</p>
                </button>
                <span class="px-4">{{ bathrooms }}</span>
                <button
                  class="w-[25px] h-[25px] text-[19px] pt-[-15px] border rounded-full shadow-md text-gray-700 hover:text-black"
                  @click="bathrooms++">
                  <p class="mt-[-4px]">+</p>
                </button>
              </div>
            </div>
          </div>

          <div class="mb-6">
            <h3 class="font-medium mb-3">Property Type</h3>
            <div class="grid grid-cols-4 gap-1.5">
              <button v-for="item in categories" :key="item.name" type="button" @click="category = item.name"
                :class="['flex flex-col items-center justify-center px-1 py-2 border-2 rounded-xl transition duration-200', category === item.name ? 'border-rose-500 bg-rose-50 text-rose-700' : 'border-gray-200 bg-white text-gray-800 hover:border-rose-300']">
                <Icon :name="item.icon" class="text-[18px] text-rose-600 mb-1" />
                <span class="text-center text-[10px] font-[500] leading-tight">{{ item.name }}</span>
              </button>
            </div>
          </div>
        </div>

        <div class="flex justify-between items-center mt-6 mb-[18px]">
          <button class="text-gray-700 underline hover:text-black" @click="resetFilters"><Icon name="fa6-solid:rotate-left" class="mr-1 align-[-2px]" />Clear all</button>
          <button
            class="bg-rose-700 flex items-center text-white font-[600] px-[15px] py-[3px] rounded-[20px] hover:bg-rose-900 duration-200"
            @click="logValues">
            <Icon name="material-symbols-light:search" class="text-[17px] mt-[3px] mr-[3px]" />
            <span class="text-[14px]">Search</span>
          </button>
        </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed, watch } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../store/auth";
import { gsap } from "gsap";
import PriceRange from "./PriceRange.vue";

export default {
  components: { PriceRange },
  props: {
    onClose: {
      required: true,
    },
  },
  setup(props, { emit }) {
    const router = useRouter();
    const title = ref("");
    const suburb = ref("");
    const country = ref("");
    const minPrice = ref(20);
    const maxPrice = ref(250);
    const beds = ref(0);
    const bathrooms = ref(0);
    const category = ref("Apartment");
    const isCategoryModalOpen = ref(false);
    // Fixed histogram: one bar per $5 step from $10, so it no longer changes on every open.
    const heights = Array.from({ length: 50 }, (_, i) => 30 + Math.round(35 * Math.abs(Math.sin(i * 0.7)) + 25 * Math.abs(Math.cos(i * 0.23))));
    const isDesktop = ref(false);
    const barWidth = ref(6.5);
    const containerWidth = ref(500);

    const categories = [
      { name: 'All', icon: 'fa-solid:border-all' },
      { name: 'Apartment', icon: 'fa-solid:building' },
      { name: 'Mountain', icon: 'fa-solid:mountain' },
      { name: 'Mansions', icon: 'fa-solid:snowflake' },
      { name: 'Hotel', icon: 'fa-solid:hotel' },
      { name: 'Castle', icon: 'mdi:castle' },
      { name: 'House', icon: 'fa-solid:home' },
      { name: 'Villa', icon: 'fa-solid:tree' },
      { name: 'Condo', icon: 'fa-solid:city' },
      { name: 'Cabin', icon: 'fa-solid:fire-alt' },
      { name: 'Beachfront', icon: 'fa-solid:umbrella-beach' },
      { name: 'Campground', icon: 'fa-solid:campground' },
      { name: 'Room', icon: 'fa-solid:bed' },
      { name: 'Warehouse', icon: 'fa-solid:warehouse' },
      { name: 'Boat', icon: 'fa-solid:ship' },
      { name: 'RV', icon: 'fa-solid:caravan' },
      { name: 'Island', icon: 'fa-solid:anchor' },
      { name: 'Eco', icon: 'fa-solid:globe' },
      { name: 'Poolside', icon: 'fa-solid:swimming-pool' },
      { name: 'Pet', icon: 'fa-solid:dog' },
      { name: 'Spa', icon: 'fa-solid:spa' },
    ];

    const toggleClose = () => {
      emit("update:onClose", !props.onClose);
    };

    const checkScreenSize = () => {
      isDesktop.value = window.innerWidth >= 768;
    };

    const backdropAnimation = computed(() => ({
      initial: { opacity: 0 },
      enter: {
        opacity: 1,
        transition: {
          type: 'tween',
          duration: isDesktop.value ? 400 : 500,
          ease: 'easeOut',
        },
      },
    }));

    const desktopAnimation = {
      initial: { x: 600, opacity: 0 },
      enter: {
        x: 0,
        opacity: 1,
        transition: {
          type: 'tween',
          duration: 400,
          ease: 'easeOut',
        },
      },
    };

    const mobileAnimation = {
      initial: { y: 900, opacity: 0 },
      enter: {
        y: 0,
        opacity: 1,
        transition: {
          type: 'tween',
          duration: 500,
          ease: 'easeInOut',
        },
      },
    };

    onMounted(() => {
      checkScreenSize();
      window.addEventListener('resize', checkScreenSize);
    });

    const handleCategoryClick = (selectedCategory) => {
      category.value = selectedCategory;
      isCategoryModalOpen.value = false;
    };

    const resetFilters = () => {
      title.value = "";
      suburb.value = "";
      country.value = "";
      minPrice.value = 10;
      maxPrice.value = 130;
      category.value = "Apartment";
      beds.value = "Any";
      bathrooms.value = "Any";
    };

    const logValues = () => {
      const searchFilters = {
        title: title.value,
        suburb: suburb.value,
        country: country.value,
        minPrice: minPrice.value,
        maxPrice: maxPrice.value,
        beds: beds.value,
        bathrooms: bathrooms.value,
        category: category.value,
      };
      console.log(searchFilters);
      useAuthStore().setSearchFilters(searchFilters);

      router.push("/listing/search-listing");
      toggleClose();
    };

    // Desktop panel grows from the right edge leftwards; closing shrinks it back before emitting.
    const desktopPanel = ref(null);
    watch(desktopPanel, (el) => {
      if (el) gsap.fromTo(el, { width: 0 }, { width: 500, duration: 0.55, ease: 'power3.out', clearProps: 'width' });
    });

    const closeModal = () => {
      if (!desktopPanel.value) return toggleClose();
      gsap.to(desktopPanel.value, { width: 0, duration: 0.4, ease: 'power3.in', onComplete: toggleClose });
    };

    const isInRange = (index) => {
      const stepValue = 10 + index * 5;
      return stepValue >= minPrice.value && stepValue <= maxPrice.value;
    };

    return {
      title,
      suburb,
      country,
      minPrice,
      maxPrice,
      beds,
      bathrooms,
      category,
      isCategoryModalOpen,
      heights,
      categories,
      handleCategoryClick,
      resetFilters,
      logValues,
      closeModal,
      isInRange,
      isDesktop,
      desktopPanel,
      desktopAnimation,
      mobileAnimation,
      backdropAnimation,
      barWidth,
      containerWidth,
    };
  },
};
</script>