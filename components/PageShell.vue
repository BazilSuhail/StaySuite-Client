<script setup>
// Shared look for legal and help pages: sticky heading and contents on the left, content on the right (desktop).
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  accent: { type: String, default: '' },
  intro: { type: String, default: '' },
  toc: { type: Array, default: () => [] },
})
</script>

<template>
  <main class="min-h-screen w-full bg-slate-100 pt-28 pb-20 px-[15px] text-gray-900">
    <div class="wrap lg:w-[90vw] lg:mx-auto grid gap-10 lg:grid-cols-2 items-start">
      <aside class="lg:sticky lg:top-28">
        <p v-if="eyebrow" class="text-rose-600 uppercase tracking-[0.12em] text-sm font-semibold">{{ eyebrow }}</p>
        <h1 class="mt-3 text-[clamp(2.5rem,5vw,3.75rem)] font-bold leading-tight">
          {{ title }} <span class="text-rose-600">{{ accent }}</span>
        </h1>
        <p v-if="intro" class="mt-4 text-gray-600 leading-relaxed">{{ intro }}</p>

        <nav v-if="toc.length" aria-label="On this page" class="mt-8 bg-white rounded-2xl p-5 shadow-sm">
          <p class="text-xs uppercase tracking-[0.12em] text-gray-400 font-semibold mb-3">On this page</p>
          <ul class="space-y-2">
            <li v-for="item in toc" :key="item.id">
              <a :href="`#${item.id}`" class="text-gray-700 hover:text-rose-600 transition-colors">{{ item.title }}</a>
            </li>
          </ul>
        </nav>
      </aside>

      <div class="space-y-6">
        <slot />
      </div>
    </div>
  </main>
</template>
