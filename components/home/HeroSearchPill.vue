<script setup>
const query = ref('')
const error = ref('')

const onSubmit = () => {
  const value = query.value.trim()
  if (!value) {
    error.value = 'Enter a destination.'
    return
  }
  error.value = ''
  navigateTo({ path: '/listing/search-listing', query: { location: value } })
}
</script>

<template>
  <form role="search" class="search" @submit.prevent="onSubmit">
    <div class="pill">
      <div class="field">
        <label for="hero-search-input" class="field-label">Where to?</label>
        <input
          id="hero-search-input"
          v-model="query"
          type="text"
          placeholder="City, region or property"
          autocomplete="off"
          :aria-invalid="error ? 'true' : undefined"
          :aria-describedby="error ? 'hero-search-error' : undefined"
          @input="error = ''"
        />
      </div>
      <button type="submit" class="submit" aria-label="Search">
        <Icon name="fa6-solid:magnifying-glass" />
      </button>
    </div>
    <p v-if="error" id="hero-search-error" class="error" role="alert">{{ error }}</p>
  </form>
</template>

<style scoped>
.search {
  width: 100%;
  max-width: 640px;
  font-family: var(--font);
}

.pill {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 8px 8px 24px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 999px;
  box-shadow: var(--shadow);
}

.field {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

.field-label {
  font-size: var(--fs-xs);
  color: var(--dim);
}

.field input {
  width: 100%;
  min-width: 0;
  padding: 4px 0;
  border: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs-sm);
  color: var(--ink);
}

.field input::placeholder {
  color: var(--dim);
}

.field input:focus-visible,
.submit:focus-visible {
  outline: 2px solid var(--lime);
  outline-offset: 2px;
}

.submit {
  flex: none;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: 50%;
  background: var(--brand);
  color: #fff;
  cursor: pointer;
}

.submit:hover {
  background: var(--brand-deep);
}

.error {
  margin: 8px 0 0 24px;
  font-size: var(--fs-xs);
  color: var(--danger);
}

@media (max-width: 480px) {
  .pill {
    flex-direction: column;
    align-items: stretch;
    padding: 12px 12px 12px 20px;
    border-radius: var(--r-md);
  }

  .submit {
    width: 100%;
    height: 44px;
    border-radius: 999px;
  }

  .error {
    margin-left: 20px;
  }
}
</style>
