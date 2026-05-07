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
    <main class="min-h-screen w-full bg-slate-100 flex items-center justify-center px-[var(--gutter)] pt-[clamp(112px,9vw,150px)] pb-[calc(var(--sec)*.6)]">
      <div class="w-full max-w-xl lg:max-w-none lg:w-[90vw] flex flex-col items-center text-center">
        <img ref="art" src="/illustrations/404-house.svg" alt="" width="400" height="300"
          class="w-[min(360px,80vw)] h-auto" />
        <div ref="copy" class="mt-8">
          <p class="inline-flex items-center gap-2 text-rose-700 font-medium tracking-[0.08em] uppercase text-[length:var(--fs-xs)]"><Icon name="fa6-solid:triangle-exclamation" class="text-[1em]" aria-hidden="true" />Error {{ error.statusCode }}</p>
          <h1 class="mt-2 text-[clamp(1.75rem,4vw,2.5rem)] font-medium tracking-[-0.03em] leading-[1.1] text-ink">{{ title }}</h1>
          <p class="mt-4 text-dim leading-relaxed">{{ message }}</p>
          <button @click="clearError({ redirect: '/' })"
            class="mt-8 btn bg-rose-600 text-white hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-50 disabled:cursor-not-allowed">
            <Icon name="fa6-solid:house" class="text-[1em]" aria-hidden="true" />Back to home
          </button>
        </div>
      </div>
    </main>
  </NuxtLayout>
</template>
