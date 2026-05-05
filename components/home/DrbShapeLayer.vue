<script setup>
defineProps({ class: { type: String, default: '' } })
</script>

<template>
  <svg
    aria-hidden="true"
    :class="`pointer-events-none absolute inset-0 z-[1] h-full w-full ${$props.class}`"
    viewBox="0 0 1200 500"
    preserveAspectRatio="xMidYMid slice"
  >
    <path d="M0,330 C220,250 400,400 620,320 C840,240 1000,380 1200,300 L1200,500 L0,500 Z" fill="#ffffff14" />
    <path d="M0,410 C280,340 520,470 780,400 C990,340 1090,430 1200,400 L1200,500 L0,500 Z" fill="#ffffff1f" />
    <circle cx="1090" cy="90" r="130" fill="#ffffff10" />
    <circle cx="110" cy="60" r="70" fill="none" stroke="#ffffff38" stroke-width="2" />
    <path d="M560,40 q30,-40 60,0 t60,0" fill="none" stroke="#ffffff40" stroke-width="3" stroke-linecap="round" />
  </svg>
</template>
