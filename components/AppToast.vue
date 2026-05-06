<script setup>
import { storeToRefs } from 'pinia';
import { useToastStore } from '@/store/toast';

const toast = useToastStore();
const { message, visible } = storeToRefs(toast);
</script>

<template>
  <Transition
    enter-active-class="transition duration-200"
    enter-from-class="opacity-0 translate-y-2"
    leave-active-class="transition duration-200"
    leave-to-class="opacity-0 translate-y-2"
  >
    <div
      v-if="visible"
      role="status"
      aria-live="polite"
      class="fixed bottom-6 left-1/2 z-[1100] flex -translate-x-1/2 items-center gap-3 rounded-full bg-gray-900 px-5 py-3 text-sm text-white shadow-lg"
    >
      <span>{{ message }}</span>
      <button type="button" aria-label="Dismiss notification" class="text-gray-300 hover:text-white" @click="toast.close()">
        &times;
      </button>
    </div>
  </Transition>
</template>
