import { defineStore } from 'pinia';
import { ref } from 'vue';
import { apiClient } from '@/utils/api';

export const useNotificationStore = defineStore('notifications', () => {
  // Live notifications received over the socket this session.
  const notifications = ref([]);
  // Notification history fetched from the API.
  const userNotifications = ref([]);

  async function fetchUserNotifications() {
    try {
      const { data } = await apiClient.get('/air-bnb/profile/notifications');
      userNotifications.value = data;
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  }

  function addLive(notification) {
    notifications.value.push(notification);
  }

  function reset() {
    notifications.value = [];
    userNotifications.value = [];
  }

  return { notifications, userNotifications, fetchUserNotifications, addLive, reset };
});
