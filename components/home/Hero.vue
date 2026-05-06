<script setup>
import { ref, onMounted } from 'vue'

// Normalized (0 to 1) outline shared by the clip and the white border.
const HERO_SHAPE =
  'M 0.028,0 H 0.972 A 0.028 0.06 0 0 1 1 0.06 V 0.94 A 0.028 0.06 0 0 1 0.972 1 H 0.388 A 0.028 0.06 0 0 1 0.36 0.94 V 0.66 A 0.028 0.06 0 0 0 0.332 0.6 H 0.028 A 0.028 0.06 0 0 1 0 0.54 V 0.06 A 0.028 0.06 0 0 1 0.028 0 Z'

// Chosen on the client so phones never download the large file.
const videoSrc = ref('')
onMounted(() => {
  videoSrc.value = window.matchMedia('(max-width: 820px)').matches
    ? '/drbeen/animations/hero-sm.mp4'
    : '/drbeen/animations/hero-lg.mp4'
})
</script>

<template>
  <section
    class="hero relative lg:w-[90vw] mx-auto  mt-[calc(var(--frame)_*_2_+_var(--nav-h))] h-[calc(100svh_-_var(--frame)_*_3_-_var(--nav-h))] px-2 pt-8 flex flex-col justify-between select-none"
    id="top"
    aria-label="StaySuite"
  >
    <div class="relative w-full h-full flex flex-col md:block flex-1">
      <!-- Masked hero container -->
      <div class="relative w-full h-[85%] shrink-0 md:h-full">
        <svg class="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
          <defs>
            <clipPath id="customHeroShape" clipPathUnits="objectBoundingBox">
              <path :d="HERO_SHAPE" />
            </clipPath>
          </defs>
        </svg>

        <div
          class="relative w-full h-full overflow-hidden transition-all duration-300"
          style="clip-path: url(#customHeroShape); background-color: #f1f5f9"
        >
          <!-- Hero media layer (parallax target) -->
          <div class="hero-layer absolute inset-0 overflow-hidden" data-hero-layer>
            <img
              class="hero-img absolute inset-0 w-full h-full object-cover object-center [--ox:50%]"
              src="/drbeen/images/drbeen.png"
              srcset="/drbeen/images/drbeen.png 1600w, /drbeen/images/drbeen.png 2752w"
              sizes="100vw"
              width="2752"
              height="1536"
              alt=""
              aria-hidden="true"
            />
            <video
              class="hero-video absolute inset-0 w-full h-full object-cover object-center"
              :src="videoSrc || undefined"
              data-src-sm="/drbeen/animations/hero-sm.mp4"
              data-src-lg="/drbeen/animations/hero-lg.mp4"
              poster="/drbeen/images/drbeen.png"
              autoplay
              muted
              loop
              playsinline
              preload="auto"
              aria-hidden="true"
              tabindex="-1"
            />
          </div>

          <!-- Top-left description -->
          <div class="absolute top-7 left-7 z-10 max-w-[280px] rounded-[10px] bg-white/60 px-5 py-4 backdrop-blur-md [box-shadow:0_2px_12px_#00000014]">
            <p class="text-sm leading-relaxed  text-black sm:text-md">
              Hand-picked homes, cabins and city flats, booked in a few taps
              and hosted by people who care.
            </p>
          </div>

          <!-- Floating stay cards -->
          <div
            class="hstack absolute [aspect-ratio:1/1.05] [width:clamp(180px,14vw,270px)] [top:clamp(120px,20%,240px)] [right:clamp(24px,8vw,150px)] mob:[width:150px] mob:[top:auto] mob:[bottom:28%] mob:[right:24px] phone:[width:132px] phone:[bottom:30%] phone:[right:20px]"
            data-hstack
            aria-label="Featured stays"
          >
            <article
              class="hcard hcard-back bg-card w-full [box-shadow:var(--shadow)] rounded-[24px] p-[7px] absolute top-0 left-[-12%] mob:rounded-[17px] mob:p-[5px]"
              data-hcard
            >
              <img
                class="[aspect-ratio:4/3] object-cover bg-ph rounded-[17px] w-full mob:rounded-[12px]"
                src="/drbeen/images/drbeen.png"
                srcset="/drbeen/images/drbeen.png 800w, /drbeen/images/drbeen.png 1600w"
                sizes="(max-width: 820px) 150px, 16vw"
                width="2400"
                height="1792"
                alt="Stay thumbnail"
                loading="eager"
              />
              <p class="hcard-price [padding:8px_6px_4px] [font-size:clamp(1rem,.8rem_+_.5vw,1.3rem)] font-medium">
                City flats
              </p>
            </article>
            <article
              class="hcard hcard-front bg-card w-[92%] [box-shadow:var(--shadow)] rounded-[24px] p-[7px] absolute top-[44%] left-[26%] mob:rounded-[17px] mob:p-[5px]"
              data-hcard
            >
              <img
                class="[aspect-ratio:4/3] object-cover bg-ph rounded-[17px] w-full mob:rounded-[12px]"
                src="/drbeen/images/drbeen.png"
                srcset="/drbeen/images/drbeen.png 800w, /drbeen/images/drbeen.png 1600w"
                sizes="(max-width: 820px) 150px, 16vw"
                width="2400"
                height="1792"
                alt="Stay thumbnail"
                loading="eager"
              />
              <div class="hcard-body [padding:9px_6px_4px]">
                <p class="hcard-price flex justify-between items-center [font-size:1rem] font-semibold">
                  Mountain cabins
                </p>
                <p class="hcard-specs text-dim mt-[2px] [font-size:.75rem] mob:hidden">
                  Photos · Reviews · Book
                </p>
              </div>
            </article>
          </div>
        </div>

        <!-- White outline drawn on top (the clip would cut a border in half) -->
        <svg
          class="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          aria-hidden="true"
          style="filter: drop-shadow(0 2px 6px rgba(0,0,0,0.12))"
        >
          <path
            :d="HERO_SHAPE"
            fill="none"
            stroke="#ffffff"
            stroke-width="6"
            vector-effect="non-scaling-stroke"
            stroke-linejoin="round"
          />
        </svg>
      </div>

      <!-- Bottom-left heading (outside the notch cutout) -->
      <div class="relative mt-aut o -mt-20 sm:mt-0 px-1 pb-2 z-20 pointer-events-none md:absolute md:mt-0 md:px-0 md:pb-0 md:-bottom-2 md:left-0 md:max-w-[32rem] max-w-full">
        <div class="pointer-events-auto">
          <div class="flex flex-col  gap-3 mb-4" data-in>
            <span class=" bg-[#e11d48] whitespace-nowrap  text-white text-sm px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(251,113,133,0.15)] w-fit">
              Stays worldwide
            </span>
            <span class="text-[11px] sm:text-xs flex flex-wrap whitespace-nowrap text-slate-900 font-[600] tracking-wide">
              Search · Book · <br class="md:hidden" />
              Arrive · Relax
            </span>
          </div>
          <h1 class="hero-title tracking-tight text-slate-900 leading-[1.08]" data-lines>
            <span class="text-[clamp(1.5rem,3.4vw,2.1rem)] font-normal text-black block overflow-hidden [margin-bottom:-.07em] [padding-bottom:.07em]">
              <span class="block">
                <span class="text-[#be123c]">Find</span> the stay
              </span>
            </span>
            <span class="text-[clamp(2.5rem,5vw,3.75rem)] font-semibold text-black block overflow-hidden [margin-bottom:-.07em] [padding-bottom:.07em]">
              <span>
                that feels <span class=" text-[#fb7185]">yours</span>
              </span>
            </span>
          </h1>
          <div class="flex flex-wrap items-center gap-3 mt-4" data-in>
            <NuxtLink to="/staysuite" class="btn btn-dark !text-xs sm:!text-[13px]">Explore stays</NuxtLink>
            <NuxtLink to="/authentication/signUp" class="btn btn-light !text-xs sm:!text-[13px]">List your property</NuxtLink>
            <NuxtLink to="/listing/search-listing" class="btn btn-light !text-xs sm:!text-[13px]">Search stays</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
