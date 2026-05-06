import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { apiClient } from '@/utils/api';
import { clearToken, getToken, isTokenValid, setToken } from '@/utils/session';
import { connectSocket, disconnectSocket } from '@/utils/socket';
import { useNotificationStore } from '@/store/notifications';
import { useToastStore } from '@/store/toast';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null);
  const loading = ref(true);
  const isInitialized = ref(false);
  const userRole = computed(() => user.value?.role ?? null);

  function onLiveNotification(notification) {
    useNotificationStore().addLive(notification);
    useToastStore().show(notification.message);
  }

  // Loads the profile and notification history, then opens the socket.
  // Throws (after logging out) if the profile cannot be loaded.
  async function startSession() {
    loading.value = true;
    try {
      const [{ data }] = await Promise.all([
        apiClient.get('/air-bnb/profile/user-info'),
        useNotificationStore().fetchUserNotifications(),
      ]);
      user.value = data;
      connectSocket(getToken(), onLiveNotification);
    } catch (error) {
      logout();
      throw error;
    } finally {
      loading.value = false;
    }
  }

  async function login(token) {
    setToken(token);
    await startSession();
  }

  function logout() {
    clearToken();
    disconnectSocket();
    user.value = null;
    useNotificationStore().reset();
  }

  async function initialize() {
    if (!import.meta.client || isInitialized.value) return;
    isInitialized.value = true;

    const token = getToken();
    if (!token) {
      loading.value = false;
      return;
    }
    if (!isTokenValid(token)) {
      logout();
      loading.value = false;
      return;
    }

    try {
      await startSession();
    } catch {
      // startSession has already logged the user out.
    }
  }

  return { user, userRole, loading, isInitialized, login, logout, initialize };
});
