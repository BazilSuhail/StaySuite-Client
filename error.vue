<script setup>
import { computed, onMounted, ref } from 'vue'
import { gsap } from 'gsap'

const props = defineProps({
  error: { type: Object, required: true },
})

const isNotFound = computed(() => props.error?.statusCode === 404)
const title = computed(() => (isNotFound.value ? 'This stay has wandered off' : 'Something went wrong'))
const message = computed(() =>
  isNotFound.value
    ? "The page you're looking for moved or never existed. Let's get you back home."
    : 'Please try again, or head back to the home page.',
)

useHead({ title: `${props.error?.statusCode ?? 'Error'} · StaySuite` })

const art = ref(null)
const copy = ref(null)

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const tl = gsap.timeline()
  tl.from(art.value, { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' })
    .from(copy.value.children, { y: 18, opacity: 0, stagger: 0.1, duration: 0.5, ease: 'power2.out' }, '-=0.3')
    .to(art.value, { y: -12, duration: 2, ease: 'sine.inOut', yoyo: true, repeat: -1 })
})
</script>

<template>
  <NuxtLayout>
    <main class="min-h-screen w-full bg-slate-100 flex items-center justify-center px-6 pt-28 pb-16">
      <div class="w-full max-w-xl flex flex-col items-center text-center">
        <img ref="art" src="/illustrations/404-house.svg" alt="" width="400" height="300"
          class="w-[min(360px,80vw)] h-auto" />
        <div ref="copy" class="mt-6">
          <p class="text-rose-600 font-semibold tracking-[0.12em] uppercase text-sm">Error {{ error.statusCode }}</p>
          <h1 class="mt-2 text-[clamp(1.75rem,4vw,2.5rem)] font-bold text-gray-900">{{ title }}</h1>
          <p class="mt-3 text-gray-600">{{ message }}</p>
          <button @click="clearError({ redirect: '/' })"
            class="mt-8 inline-flex items-center bg-rose-600 hover:bg-rose-700 text-white px-6 py-3 rounded-full font-semibold transition-colors">
            Back to home
          </button>
        </div>
      </div>
    </main>
  </NuxtLayout>
</template>
