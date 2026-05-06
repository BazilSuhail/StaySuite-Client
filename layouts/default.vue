<script setup>
import { useAuthStore } from '../store/auth';
import Navbar from '../components/Navbar.vue';
import { computed, onMounted } from 'vue';
import Footer from '../components/Footer.vue';

const route = useRoute();
const showChrome = computed(() => !['/authentication/signIn', '/authentication/signUp'].includes(route.path));
const showFooter = showChrome;

const authStore = useAuthStore();

// Ensure initialization happens only on client-side
onMounted(() => {
  authStore.initialize();
});
</script>

<template>
  <div>
    <Navbar v-if="showChrome" />
    <div>
      <slot />
    </div>
    <Footer v-if="showFooter" />

  </div>
</template>
