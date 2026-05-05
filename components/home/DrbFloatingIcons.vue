<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { gsap } from 'gsap'
import DrbIcon from './DrbIcon.vue'

const REDUCED = '(prefers-reduced-motion: reduce)'
const ITEMS = [
  { id: 'i-star', x: '7%', y: '16%', size: 26 },
  { id: 'i-heart', x: '88%', y: '20%', size: 24 },
  { id: 'i-bolt', x: '80%', y: '70%', size: 30 },
  { id: 'i-chart', x: '12%', y: '74%', size: 26 },
  { id: 'i-pin', x: '52%', y: '12%', size: 22 },
  { id: 'i-tag', x: '62%', y: '82%', size: 22 },
]

defineProps({ interactive: { type: Boolean, default: false } })

const el = ref(null)
let ctx

onMounted(() => {
  if (matchMedia(REDUCED).matches) return
  ctx = gsap.context(() => {
    gsap.to('[data-float-icon]', {
      y: (i) => (i % 2 ? -14 : 14),
      x: (i) => (i % 3 ? 6 : -6),
      rotation: (i) => (i % 2 ? 8 : -8),
      duration: 3.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      stagger: 0.35,
    })
  }, el.value)
})
onBeforeUnmount(() => ctx?.revert())

const hover = (e, on) => {
  if (matchMedia(REDUCED).matches) return
  gsap.to(e.currentTarget, {
    scale: on ? 1.35 : 1,
    rotation: on ? 18 : 0,
    y: on ? -10 : 0,
    duration: 0.45,
    ease: on ? 'back.out(2.5)' : 'power2.out',
    overwrite: 'auto',
  })
}
</script>

<template>
  <div ref="el" aria-hidden="true" class="pointer-events-none absolute inset-0 z-[1]">
    <span v-for="item in ITEMS" :key="item.id" data-float-icon="" class="absolute" :style="{ left: item.x, top: item.y }">
      <span
        :class="`grid h-[46px] w-[46px] place-items-center rounded-[17px] bg-[#ffffff26] text-white backdrop-blur-sm ${interactive ? 'pointer-events-auto cursor-pointer' : ''}`"
        @mouseenter="interactive && hover($event, true)"
        @mouseleave="interactive && hover($event, false)"
      >
        <DrbIcon :id="item.id" :size="item.size * 0.6" />
      </span>
    </span>
  </div>
</template>
