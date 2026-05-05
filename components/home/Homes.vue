<script setup>
import DrbIcon from './DrbIcon.vue'
import { AIRBNB_IMAGES } from '@/assets/images'

const HOMES = [
  {
    img: AIRBNB_IMAGES[0], width: 2752, height: 1536, pos: '70% 50%',
    alt: 'Cliffside villa with infinity pool in Santorini',
    tag: 'New', name: 'Cliffside villa with infinity pool', price: '$420 / night', place: 'Santorini, Greece · 4 guests',
    specs: [['i-star', 'Sea view'], ['i-chart', 'Free cancellation'], ['i-tag', 'Instant book']],
  },
  {
    img: AIRBNB_IMAGES[1], width: 2400, height: 1792, pos: '50% 50%',
    alt: 'Timber cabin in the pines near Banff',
    tag: 'Guest favourite', name: 'Timber cabin in the pines', price: '$185 / night', place: 'Banff, Canada · 3 guests',
    specs: [['i-star', 'Fireplace'], ['i-chart', 'Free cancellation'], ['i-tag', 'Instant book']],
  },
  {
    img: AIRBNB_IMAGES[2], width: 2400, height: 1792, pos: '50% 50%',
    alt: 'Loft above the old town in Lisbon',
    tag: 'Superhost', name: 'Loft above the old town', price: '$140 / night', place: 'Lisbon, Portugal · 2 guests',
    specs: [['i-star', 'Balcony'], ['i-chart', 'Free cancellation'], ['i-tag', 'Instant book']],
  },
  {
    img: AIRBNB_IMAGES[3], width: 2400, height: 1792, pos: '50% 50%',
    alt: 'Beach house steps from the sand in Tulum',
    tag: 'New', name: 'Beach house steps from the sand', price: '$260 / night', place: 'Tulum, Mexico · 6 guests',
    specs: [['i-star', 'Pool'], ['i-chart', 'Free cancellation'], ['i-tag', 'Instant book']],
  },
  {
    img: AIRBNB_IMAGES[4], width: 2400, height: 1792, pos: '50% 50%',
    alt: 'Rice-field retreat in Ubud',
    tag: 'Rare find', name: 'Rice-field retreat', price: '$150 / night', place: 'Ubud, Bali · 4 guests',
    specs: [['i-star', 'Garden'], ['i-chart', 'Free cancellation'], ['i-tag', 'Instant book']],
  },
  {
    img: AIRBNB_IMAGES[5], width: 1536, height: 2752, pos: '50% 40%',
    alt: 'Lakeside farmhouse on Lake Como',
    tag: 'Guest favourite', name: 'Lakeside farmhouse', price: '$310 / night', place: 'Lake Como, Italy · 8 guests',
    specs: [['i-star', 'Dock'], ['i-chart', 'Free cancellation'], ['i-tag', 'Instant book']],
  },
]
</script>

<template>
  <section class="homes pb-[var(--sec)] lg:max-w-300 lg:mx-auto" id="homes" aria-labelledby="homes-title">
    <div class="wrap homes-head flex justify-between items-end gap-[24px] mob:flex-col mob:items-start">
      <div>
        <h2 class="h2" id="homes-title" data-rise="">Fresh on StaySuite</h2>
        <p class="text-dim text-[length:var(--fs-sm)] mt-[14px]" data-rise="">New stays listed every week, checked by our team before they go live.</p>
      </div>
      <div class="homes-nav flex gap-[8px] mob:hidden" data-rise="">
        <button class="round" type="button" aria-label="Previous stays" aria-controls="homes-track" data-prev="" disabled>
          <DrbIcon id="i-left" :size="20" />
        </button>
        <button class="round" type="button" aria-label="Next stays" aria-controls="homes-track" data-next="">
          <DrbIcon id="i-arrow" :size="20" />
        </button>
      </div>
    </div>
    <ul
      class="homes-track [--edge:max(var(--gutter),calc((100%_-_var(--max))/2))] [padding:clamp(36px,4vw,56px)_var(--edge)_8px] [scroll-padding-inline:var(--edge)] [overscroll-behavior-x:contain] [scroll-snap-type:x_mandatory] [scrollbar-width:none] cursor-grab [gap:clamp(12px,1.2vw,20px)] flex overflow-x-auto [&::-webkit-scrollbar]:hidden focus-visible:[outline-offset:-4px] [&.is-drag]:cursor-grabbing [&.is-drag]:[scroll-snap-type:none] [&.is-drag]:[user-select:none] [&.is-drag]:[-webkit-user-select:none]"
      id="homes-track"
      aria-label="New stays"
      tabindex="0"
      data-track=""
    >
      <li v-for="h in HOMES" :key="h.name" class="home group snap-start flex-none [width:clamp(270px,27vw,400px)] mob:[width:min(80vw,420px)]" data-home="">
        <article class="relative">
          <div class="home-ph relative overflow-hidden bg-ph rounded-[var(--r-md)] [aspect-ratio:4/3.2]">
            <img
              class="object-cover w-full h-full [transition:scale_.9s_var(--ease)] group-hover:[scale:1.05]"
              :src="h.img"
              :width="h.width"
              :height="h.height"
              :style="`object-position: ${h.pos}`"
              :alt="h.alt"
              loading="lazy"
              decoding="async"
              draggable="false"
              data-ph=""
            >
            <span class="chip chip-lime home-tag absolute top-[14px] left-[14px]">{{ h.tag }}</span>
            <button
              class="home-save z-[2] grid place-items-center w-[44px] h-[44px] rounded-full bg-[#fdfdfbeb] absolute top-[12px] right-[12px] [transition:background-color_.2s,color_.2s] hover:bg-card aria-pressed:bg-ink aria-pressed:text-lime aria-pressed:[--fill:currentColor]"
              type="button"
              aria-pressed="false"
              :aria-label="`Save ${h.name}`"
              data-save-home=""
            >
              <DrbIcon id="i-heart" :size="18" />
            </button>
          </div>
          <div class="home-body [padding:16px_4px_0]">
            <p class="home-price [letter-spacing:-.03em] [font-variant-numeric:tabular-nums] [font-size:1.5rem] font-medium">{{ h.price }}</p>
            <h3 class="home-name [font-size:var(--fs-md)] mt-[2px] font-medium">
              <a class="after:content-[''] after:absolute after:inset-0" href="#contact">{{ h.name }}</a>
            </h3>
            <p class="home-place flex items-center gap-[6px] mt-[2px] text-dim [font-size:.9375rem]">
              <DrbIcon id="i-pin" :size="14" />{{ h.place }}
            </p>
            <ul class="home-specs flex gap-[18px] mt-[14px] pt-[14px] [border-top:1px_solid_var(--line)] [font-size:.875rem]">
              <li v-for="[icon, text] in h.specs" :key="text" class="flex items-center gap-[6px]">
                <DrbIcon :id="icon" :size="16" />{{ text }}
              </li>
            </ul>
          </div>
        </article>
      </li>
    </ul>
    <div class="wrap">
      <div class="homes-bar bg-line rounded-[2px] h-[2px] [margin-top:clamp(28px,3vw,44px)] overflow-hidden" aria-hidden="true">
        <span class="block bg-ink h-full [transform-origin:0]" data-bar=""></span>
      </div>
    </div>
  </section>
</template>
