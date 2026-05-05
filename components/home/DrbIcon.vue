<script setup>
// Symbols come from <DrbSprite /> rendered once in pages/index.vue.
defineProps({
  id: { type: String, required: true },
  size: { type: Number, default: 16 },
  class: { type: [String, Array, Object], default: undefined },
  style: { type: [String, Object], default: undefined },
})
</script>

<template>
  <svg :width="size" :height="size" aria-hidden="true" :class="$props.class" :style="style">
    <use :href="`#${id}`" />
  </svg>
</template>
