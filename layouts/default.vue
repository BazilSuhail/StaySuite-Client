<script setup>
import Navbar from '../components/Navbar.vue';
import { computed } from 'vue';
import Footer from '../components/Footer.vue';

const route = useRoute();
const showChrome = computed(() => !['/authentication/signIn', '/authentication/signUp'].includes(route.path));
const showFooter = showChrome;

</script>

<template>
  <div>
    <Navbar v-if="showChrome" />
    <div>
      <slot />
    </div>
    <Footer v-if="showFooter" />
    <AppToast />

  </div>
</template>
