<script setup>
// Dual-thumb price slider. Both native inputs share one track; only the thumbs take pointer events.
const props = defineProps({
  min: { type: Number, required: true },
  max: { type: Number, required: true },
  floor: { type: Number, default: 10 },
  ceil: { type: Number, default: 250 },
})
const emit = defineEmits(['update:min', 'update:max'])

const pct = (v) => ((v - props.floor) / (props.ceil - props.floor)) * 100
const onMin = (e) => emit('update:min', Math.min(Number(e.target.value), props.max))
const onMax = (e) => emit('update:max', Math.max(Number(e.target.value), props.min))
</script>

<template>
  <div class="relative h-6">
    <div class="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 rounded-full bg-gray-300"></div>
    <div class="absolute top-1/2 -translate-y-1/2 h-1 rounded-full bg-rose-500"
      :style="{ left: `${pct(min)}%`, right: `${100 - pct(max)}%` }"></div>
    <input type="range" :min="floor" :max="ceil" :value="min" aria-label="Minimum price"
      class="price-range__input" @input="onMin" />
    <input type="range" :min="floor" :max="ceil" :value="max" aria-label="Maximum price"
      class="price-range__input" @input="onMax" />
  </div>
</template>

<style scoped>
.price-range__input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  appearance: none;
  background: transparent;
  pointer-events: none;
}
.price-range__input::-webkit-slider-runnable-track {
  background: transparent;
}
.price-range__input::-moz-range-track {
  background: transparent;
}
.price-range__input::-webkit-slider-thumb {
  -webkit-appearance: none;
  pointer-events: auto;
  width: 18px;
  height: 18px;
  margin-top: -7px;
  border-radius: 50%;
  background: #be123c;
  border: 2px solid #fff;
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.25);
  cursor: pointer;
}
.price-range__input::-moz-range-thumb {
  pointer-events: auto;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #be123c;
  border: 2px solid #fff;
  cursor: pointer;
}
.price-range__input:focus-visible::-webkit-slider-thumb {
  outline: 2px solid #fb7185;
  outline-offset: 2px;
}
</style>
