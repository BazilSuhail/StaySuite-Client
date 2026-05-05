<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const bar = ref(null)
let frame = 0

function update() {
  frame = 0
  const max = document.documentElement.scrollHeight - window.innerHeight
  const progress = max > 0 ? window.scrollY / max : 0
  bar.value.style.transform = `scaleX(${progress})`
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(update)
}

onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div ref="bar" class="scroll-progress" aria-hidden="true" />
</template>

<style scoped>
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 1000;
  background: var(--lime);
  transform-origin: left;
  transform: scaleX(0);
  pointer-events: none;
}
</style>
