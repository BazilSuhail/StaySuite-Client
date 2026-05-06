<template>
  <header class="md:bg-transparent fixed w-full  z-50 top-0">

    <FiltersModal v-if="isFiltersModalOpen" v-model:onClose="isFiltersModalOpen" />
    <NotificationPanel :isOpen="isNotificationPanelOpen" @close="isNotificationPanelOpen = false" />

    <nav ref="desktopNav" class="hidden md:block">
      <div
        class="relative mt-4 mx-auto w-[calc(100%-2rem)] max-w-300 lg:w-[90vw] lg:max-w-none">
        <div class="flex justify-between items-center">
          <div class="flex items-center gap-5 max-w-[500px] bg-white rounded-full shadow-[0_4px_20px_rgb(0,0,0,0.06)] pl-3 pr-5 py-2">
            <img src="/navbarLogo.webp" alt="" class="w-[30px]" />
            <NuxtLink to="/" class="text-[20px] font-[700] text-red-500">
              StaySuite
            </NuxtLink>
            <NuxtLink to="/" class="hidden lg:block text-gray-500 font-normal hover:text-gray-800">About</NuxtLink>
            <NuxtLink to="/authentication/signIn" class="hidden lg:block text-gray-500 font-normal hover:text-gray-800">Experiences</NuxtLink>
          </div>

          <div v-if="!isHomePath" @click="isFiltersModalOpen = true"
            class="hidden cursor-pointer sm:flex items-center border-[2px] xl:mr-[-165px] z-90 rounded-full py-2 px-4 shadow-md">
            <p
              class="bg-transparent grow outline-hidden border-r-[2px] border-gray-200 px-[8px] font-[600] text-gray-700">
              Anywhere
            </p>
            <p
              class="bg-transparent grow outline-hidden border-r-[2px] border-gray-200 px-[8px] font-[600] text-[15px] text-gray-700">
              Any week
            </p>
            <p class="bg-transparent grow outline-hidden px-[8px] font-[600] text-[15px] text-gray-500">
              Any Guests
            </p>
            <Icon name="ic:baseline-search" class="bg-red-500 text-white rounded-full p-[5.5px] ml-[6px] text-[28px]" />
          </div>

          <client-only>
            <div class="flex items-center gap-4 max-w-[500px] bg-white rounded-full shadow-[0_4px_20px_rgb(0,0,0,0.06)] pl-5 pr-3 py-2 z-[900]">
              <button @click="isFiltersModalOpen = true" class="hidden lg:block text-gray-500 font-normal hover:text-gray-800">Filters</button>
              <button v-if="user" @click="isNotificationPanelOpen = true"
                class="hidden md:inline-flex items-center space-x-2 hover:text-black relative">
                <Icon name="ic:baseline-notifications"
                  class="text-[28px] text-gray-500" />
                <div v-if="totalNotificationsCount > 0"
                  class="absolute text-[11px] font-[700] rounded-full w-[22px] h-[22px] -top-[8px] -right-[8px] text-white text-center bg-rose-600 border-[2px] border-white flex items-center justify-center">
                  {{ totalNotificationsCount > 99 ? '99+' : totalNotificationsCount }}
                </div>
              </button>
              <div @click="toggleMenu"
                class="flex items-center gap-2 rounded-full pl-3 pr-1.5 py-1.5 bg-gray-50 hover:shadow-md transition-shadow">
                <Icon name="material-symbols:menu" class="text-[20px] text-gray-500 sm:block hidden" />
                <div
                  class="w-[24px] h-[24px] bg-gray-400 flex items-center justify-center rounded-full overflow-hidden">
                  <Icon name="fa:user" class="text-[14px] text-white" />
                </div>
              </div>
            </div>
          </client-only>
        </div>

        <Transition :css="false" @enter="enterMenu" @leave="leaveMenu">
        <div v-if="isOpen" class="hidden md:block">
          <div @click="toggleMenu"
            class="flex flex-col absolute z-[800] right-0 mr-4 w-[min(320px,calc(100vw-2rem))] max-h-[70vh] overflow-y-auto bg-white rounded-2xl ring-1 ring-gray-100 shadow-xl mt-4 p-3">
            <div>
              <div v-if="user">
                <NuxtLink to="/authentication/profile"
                  class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                  <Icon name="fa6-solid:user" class="mr-2 text-[16px] align-[-2px]" />Profile
                </NuxtLink>
                <button @click="handleLogout()"
                  class="px-[12px] text-start text-white pb-[2px] bg-rose-500 my-[8px] hover:bg-rose-200 hover:text-rose-700 rounded-lg">
                  <Icon name="fa6-solid:right-from-bracket" class="mr-2 text-[16px] align-[-2px]" />Logout
                </button>

                <div class="w-full bg-gray-200 h-[2px] my-2"></div>
              </div>
              <div v-else>
                <NuxtLink to="/authentication/signUp"
                  class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                  <Icon name="fa6-solid:user-plus" class="mr-2 text-[16px] align-[-2px]" />Sign up
                </NuxtLink>
                <NuxtLink to="/authentication/signIn"
                  class="pl-[12px] block py-2 text-rose-600 font-[600] hover:bg-gray-100 rounded-lg">
                  <Icon name="fa6-solid:right-to-bracket" class="mr-2 text-[16px] align-[-2px]" />Log in
                </NuxtLink>
              </div>


              <div v-if="user">
                <div v-if="userRole === 'Host'">
                  <NuxtLink to="/host/host-listings"
                    class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                    <Icon name="fa6-solid:house" class="mr-2 text-[16px] align-[-2px]" />Host Listing
                  </NuxtLink>
                  <NuxtLink to="/host/host-bookings"
                    class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                    <Icon name="fa6-solid:calendar-check" class="mr-2 text-[16px] align-[-2px]" />Host Bookings
                  </NuxtLink>
                  <NuxtLink to="/host/add-listing"
                    class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                    <Icon name="fa6-solid:square-plus" class="mr-2 text-[16px] align-[-2px]" />Add Listing
                  </NuxtLink>
                </div>
                <div v-else>
                  <NuxtLink to="/guest/favouriteListing"
                    class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                    <Icon name="fa6-solid:heart" class="mr-2 text-[16px] align-[-2px]" />Favourites
                  </NuxtLink>
                  <NuxtLink to="/guest/reserved-bookings"
                    class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                    <Icon name="fa6-solid:calendar-days" class="mr-2 text-[16px] align-[-2px]" />Reserved Bookings
                  </NuxtLink>
                  <NuxtLink to="/guest/reservations-history"
                    class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                    <Icon name="fa6-solid:clock-rotate-left" class="mr-2 text-[16px] align-[-2px]" />Past Experiences
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
        </Transition>
      </div>
    </nav>

    <nav class="md:hidden block">
      <div class="flex z-[900] items-center py-[10px] px-[18px] w-screen">
        <div @click="isFiltersModalOpen = true"
          class="border-[2px] w-[85%] border-gray-300 rounded-[25px] flex items-center py-[5px] px-3">
          <Icon name="fa:search" class="text-gray-700 mr-5" size="25" />
          <div class="flex-1 text-[14px] text-gray-500">
            <div class="font-medium">Where to?</div>
            <div class="text-[12px] text-gray-400">Anywhere · Any week · Add guests</div>
          </div>
        </div>
        <div class="w-[15%] flex pl-[15px] justify-center">
          <div class="border-[2px] p-1 w-[45px] h-[45px] border-gray-300 rounded-full bg-gray-100">
            <Icon name="material-symbols:list" @click="toggleMenu" class="text-gray-500 mt-[1px]" size="32" />
          </div>
        </div>
      </div>

      <client-only>
        <Transition :css="false" @enter="enterMenu" @leave="leaveMenu">
        <div v-if="isOpen" class="sm:hidden ">
          <div class="flex flex-col bg-white rounded-2xl shadow-md mt-2 p-4 max-h-[70vh] overflow-y-auto">
            <div v-if="user">
              <div v-if="userRole === 'Host'">
                <NuxtLink to="/host/host-bookings" @click="toggleMenu"
                  class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                  <Icon name="fa6-solid:calendar-check" class="mr-2 text-[16px] align-[-2px]" />Host Bookings
                </NuxtLink>
                <NuxtLink to="/host/add-listing" @click="toggleMenu"
                  class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                  <Icon name="fa6-solid:square-plus" class="mr-2 text-[16px] align-[-2px]" />Add Listing
                </NuxtLink>
              </div>
              <div v-else>
                <NuxtLink to="/guest/reservations-history" @click="toggleMenu"
                  class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                  <Icon name="fa6-solid:clock-rotate-left" class="mr-2 text-[16px] align-[-2px]" />Bookings History
                </NuxtLink>
                <NuxtLink to="/guest/reserved-bookings" @click="toggleMenu"
                  class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                  <Icon name="fa6-solid:calendar-days" class="mr-2 text-[16px] align-[-2px]" />Reserved Bookings
                </NuxtLink>
              </div>
            </div>

            <NuxtLink to="/footer/privacy-policy" @click="toggleMenu"
              class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
              <Icon name="fa6-solid:shield-halved" class="mr-2 text-[16px] align-[-2px]" />Privacy Policy
            </NuxtLink>

            <div class="w-full bg-gray-200 h-[2px] my-2"></div>

            <div v-if="user">
              <NuxtLink to="/authentication/profile" @click="toggleMenu"
                class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                <Icon name="fa6-solid:user" class="mr-2 text-[16px] align-[-2px]" />Profile
              </NuxtLink>
              <button @click="handleLogout"
                class="pl-[12px] text-start block py-2 text-rose-600 hover:bg-rose-400 font-[600] rounded-lg">
                <Icon name="fa6-solid:right-from-bracket" class="mr-2 text-[16px] align-[-2px]" />Logout
              </button>
            </div>
            <div v-else>
              <NuxtLink to="/authentication/signUp" @click="toggleMenu"
                class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                <Icon name="fa6-solid:user-plus" class="mr-2 text-[16px] align-[-2px]" />Sign up
              </NuxtLink>
              <NuxtLink to="/authentication/signIn" @click="toggleMenu"
                class="pl-[12px] block py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                <Icon name="fa6-solid:right-to-bracket" class="mr-2 text-[16px] align-[-2px]" />Log in
              </NuxtLink>
            </div>
          </div>
        </div>
        </Transition>
      </client-only>

      <div
        v-if="user"
        :class="`fixed bottom-0 left-0 w-full bg-white shadow-lg flex justify-between py-2 transition-transform duration-300 px-[40px] ${getNavbarTranslateClasses} ${getNavbarClasses} '}`">
        <NuxtLink to="/" :class="`flex flex-col items-center ${isActive('/') ? 'text-rose-600' : 'text-gray-400'}`">
          <Icon name="fa6-solid:house-chimney" class="mb-[6px] text-[24px]" />
          <span class="text-xs">Home</span>
        </NuxtLink>

        <client-only>
          <div v-if="user">
            <div v-if="userRole === 'Host'" class="flex items-center">
              <NuxtLink to="/host/host-bookings"
                :class="`flex flex-col items-center ${isActive('/host/host-bookings') ? 'text-rose-600' : 'text-gray-400'}`">
                <Icon name="fa6-solid:calendar-check" class="mb-[6px] text-[24px]" />
                <span class="text-xs">Bookings</span>
              </NuxtLink>
            </div>

            <div v-else>
              <NuxtLink to="/guest/favouriteListing"
                :class="`flex flex-col items-center ${isActive('/guest/favouriteListing') ? 'text-rose-600' : 'text-gray-400'}`">
                <Icon name="fa6-solid:heart" class="mb-[6px] text-[24px]" />
                <span class="text-xs">Favourites</span>
              </NuxtLink>
            </div>
          </div>

          <div v-if="user">
            <div v-if="userRole === 'Host'">
              <NuxtLink to="/host/host-listings"
                :class="`flex flex-col items-center ${isActive('/host/host-listings') ? 'text-rose-600' : 'text-gray-400'}`">
                <Icon name="fa6-solid:gauge-high" class="mb-[6px] text-[24px]" />
                <span class="text-xs">Dashboard</span>
              </NuxtLink>
            </div>

            <div v-else>
              <NuxtLink to="/guest/reserved-bookings"
                :class="`flex flex-col items-center ${isActive('/guest/reserved-bookings') ? 'text-rose-600' : 'text-gray-400'}`">
                <Icon name="fa6-solid:calendar-days" class="mb-[6px] text-[24px]" />
                <span class="text-xs">Bookings</span>
              </NuxtLink>
            </div>
          </div>

          <div v-if="user">
            <button @click="isNotificationPanelOpen = true" :class="`relative flex flex-col items-center ${isActive('/notifications/host') || isActive('/notifications/guest') ? 'text-rose-600' : 'text-gray-400'
              }`">
              <Icon name="fa6-solid:bell" class="mb-[5px] text-[26px]" />

              <div v-if="totalNotificationsCount > 0"
                class="absolute text-[11px] font-[700] rounded-full w-[22px] h-[22px] -top-[8px] -right-[8px] text-white text-center bg-rose-600 flex items-center justify-center">
                {{ totalNotificationsCount > 99 ? '99+' : totalNotificationsCount }}
              </div>

              <span class="text-xs">Alerts</span>
            </button>
          </div>
          <div v-else>
            <NuxtLink to="/authentication/signUp" :class="`flex flex-col items-center ${isActive('/authentication/signUp') ? 'text-rose-600' : 'text-gray-400'
              }`">
              <Icon name="fa6-solid:user-plus" class="mb-[6px] text-[24px]" />
              <span class="text-xs">Register</span>
            </NuxtLink>
          </div>

          <div>
            <NuxtLink :to="user ? '/authentication/profile' : '/authentication/signIn'"
              :class="`flex flex-col items-center ${isActive(user ? '/authentication/profile' : '/authentication/signIn') ? 'text-rose-600' : 'text-gray-400'}`">
              <Icon :name="user ? 'fa6-solid:user-large' : 'fa6-solid:right-to-bracket'" class="mb-[6px] text-[24px]" />
              <span class="text-xs">{{ user ? 'Profile' : 'JoinUs' }}</span>
            </NuxtLink>
          </div>
        </client-only>

      </div>
    </nav>
  </header>
</template>

<script>
import { ref } from 'vue';
import { storeToRefs } from "pinia";
import { useAuthStore } from "../store/auth.js"
import FiltersModal from '@/components/FilterModal.vue';
import NotificationPanel from '@/components/NotificationPanel.vue';
import { useRouter } from "vue-router";
import { gsap } from "gsap";


export default {
  components: {
    FiltersModal,
    NotificationPanel
  },
  setup() {
    const isFiltersModalOpen = ref(false);
    const userStore = useAuthStore();
    const userStored = storeToRefs(userStore);
    const router = useRouter();
    
    return {
      router,
      isFiltersModalOpen,
      user: userStored.user,
      userRole: userStored.userRole,
      notifications: userStored.notifications,
      userNotifications: userStored.userNotifications,
      logout: userStore.logout,
    };
  },
  computed: {
    totalNotificationsCount() {
      // Only count LIVE socket notifications, not historical ones
      return this.notifications?.length || 0;
    },
    isHomePath() {
      return this.$route.path === '/';
    },
    getNavbarClasses() {
      if (import.meta.client) {
        return this.scrollPosition > window.innerHeight ? 'bg-[#000000c5]' : 'bg-navbar-color';
      }
      return 'bg-navbar-color';
    },
    getNavbarTranslateClasses() {
      if (import.meta.client) {
        return !this.isScrollingUp && this.scrollPosition > 50 ? 'translate-y-[70px]' : 'translate-y-0';
      }
      return 'translate-y-0';
    },
  },
  data() {
    return {
      isOpen: false,
      showSearchBar: false,
      homePath: true,
      scrollPosition: 0,
      isScrollingUp: true,
      prevScrollPosition: 0,
      isNotificationPanelOpen: false,
      navHidden: false,
      navLastY: 0,
      //showFilterModal: false,
    };
  },
  watch: {
    $route(newRoute) {
      this.homePath = newRoute.path === '/';
    },
  },
  methods: {
    toggleMenu() {
      this.isOpen = !this.isOpen;
    },
    isActive(route) {
      return this.$route.path === route;
    },
    handleLogout() {
      //localStorage.removeItem('token');
      this.logout();
      //toggleMenu();
      this.isOpen = false;
      this.router.push('/authentication/signIn');
    },
    handleScroll() {
      if (window.scrollY > 50) {
        this.showSearchBar = true;
      } else {
        this.showSearchBar = false;
      }
    },
    handleScrollDirection() {
      const currentScrollPos = window.scrollY;
      if (currentScrollPos > this.prevScrollPosition) {
        this.isScrollingUp = false;
      } else {
        this.isScrollingUp = true;
      }
      this.prevScrollPosition = currentScrollPos;
      this.scrollPosition = currentScrollPos;
    },
    enterMenu(el, done) {
      gsap.fromTo(el,
        { y: -12, opacity: 0, scale: 0.96, transformOrigin: 'top right' },
        { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out', onComplete: done });
    },
    leaveMenu(el, done) {
      gsap.to(el, { y: -8, opacity: 0, scale: 0.96, duration: 0.2, ease: 'power2.in', onComplete: done });
    },
    handleNavVisibility() {
      // Hide the floating desktop pill on scroll down, show it on scroll up.
      const y = window.scrollY;
      const delta = y - this.navLastY;
      if (Math.abs(delta) < 6) return;
      this.navLastY = y;
      const hide = delta > 0 && y > 120;
      if (hide === this.navHidden) return;
      this.navHidden = hide;
      gsap.to(this.$refs.desktopNav, { yPercent: hide ? -150 : 0, duration: 0.45, ease: 'power3.out', overwrite: true });
    },
    closeFilterModal() {
      this.isFiltersModalOpen = false;
    },
  },
  mounted() {
    this.navLastY = window.scrollY;
    window.addEventListener('scroll', this.handleScroll);
    window.addEventListener('scroll', this.handleScrollDirection);
    window.addEventListener('scroll', this.handleNavVisibility, { passive: true });
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('scroll', this.handleScrollDirection);
    window.removeEventListener('scroll', this.handleNavVisibility);
  },
};
</script>
