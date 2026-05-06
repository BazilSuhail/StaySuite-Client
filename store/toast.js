import { defineStore } from 'pinia';
import { ref } from 'vue';

const DEFAULT_DURATION = 6000;

export const useToastStore = defineStore('toast', () => {
  const message = ref('');
  const visible = ref(false);
  let timer = null;

  function close() {
    clearTimeout(timer);
    timer = null;
    visible.value = false;
  }

  function show(text, duration = DEFAULT_DURATION) {
    clearTimeout(timer);
    message.value = text;
    visible.value = true;
    timer = setTimeout(close, duration);
  }

  return { message, visible, show, close };
});
