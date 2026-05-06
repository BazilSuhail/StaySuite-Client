import { useAuthStore } from '../store/auth';

export default defineNuxtPlugin(() => {
  if (import.meta.client) {
    const authStore = useAuthStore();
    authStore.initialize(); // Initialize the store in the client environment
  }
});