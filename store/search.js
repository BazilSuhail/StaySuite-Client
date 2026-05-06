import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useSearchStore = defineStore('search', () => {
  const filters = ref({});

  function setFilters(next) {
    filters.value = next;
  }

  return { filters, setFilters };
});
