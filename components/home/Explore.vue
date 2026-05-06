<script setup>
import DrbIcon from './DrbIcon.vue'
import { AIRBNB_IMAGES } from '@/assets/images'

const places = [
  { name: 'Lisbon', region: 'Portugal', stays: 412, img: AIRBNB_IMAGES[2] },
  { name: 'Kyoto', region: 'Japan', stays: 286, img: AIRBNB_IMAGES[5] },
  { name: 'Cape Town', region: 'South Africa', stays: 341, img: AIRBNB_IMAGES[8] },
  { name: 'Tulum', region: 'Mexico', stays: 198, img: AIRBNB_IMAGES[11] },
  { name: 'Amalfi Coast', region: 'Italy', stays: 254, img: AIRBNB_IMAGES[13] },
  { name: 'Banff', region: 'Canada', stays: 167, img: AIRBNB_IMAGES[15] }
]
</script>

<template>
  <section class="explore [padding:0_var(--frame)] lg:w-[90vw] lg:mx-auto" id="explore" aria-labelledby="explore-title">
    <div class="map isolate rounded-[var(--r-lg)] bg-dark [height:clamp(560px,90svh,920px)] text-on-dark relative overflow-hidden mob:[height:max(600px,88svh)]" data-map="">
      <div class="map-ph absolute inset-0 after:content-[''] after:absolute after:inset-0 after:[background:radial-gradient(46%_40%_at_50%_50%,#141414c7,#0000_100%)]">
        <img
          class="map-img object-cover [object-position:50%_22%] w-full h-full"
          :src="AIRBNB_IMAGES[0]"
          :srcset="`${AIRBNB_IMAGES[0]} 1200w, ${AIRBNB_IMAGES[0]} 2048w`"
          sizes="100vw"
          width="2048"
          height="2048"
          alt=""
          loading="lazy"
          decoding="async"
          data-ph=""
        />
      </div>

      <ul class="map-pins z-[1] absolute inset-0" aria-hidden="true">
        <li class="mchip absolute left-[var(--x)] top-[var(--y)] mob:[left:min(var(--x),calc(100%_-_132px))] flex items-center gap-[6px] h-[30px] whitespace-nowrap [font-size:.8125rem] font-medium after:content-[''] after:[background:inherit] after:w-[8px] after:h-[8px] after:ml-[-4px] after:absolute after:bottom-[-4px] after:left-[50%] after:[rotate:45deg] text-[#fff] bg-[#5a5a57] rounded-[11px] [padding:0_11px]" style="--x: 9%; --y: 12%"><span>{{ places[0].name }}</span></li>
        <li class="mchip absolute left-[var(--x)] top-[var(--y)] mob:[left:min(var(--x),calc(100%_-_132px))] flex items-center gap-[6px] h-[30px] whitespace-nowrap [font-size:.8125rem] font-medium after:content-[''] after:[background:inherit] after:w-[8px] after:h-[8px] after:ml-[-4px] after:absolute after:bottom-[-4px] after:left-[50%] after:[rotate:45deg] text-[#fff] bg-[#5a5a57] rounded-[11px] [padding:0_11px]" style="--x: 13%; --y: 21%"><span>{{ places[1].name }}</span></li>
        <li class="mchip mchip-lime absolute left-[var(--x)] top-[var(--y)] mob:[left:min(var(--x),calc(100%_-_132px))] flex items-center gap-[6px] h-[30px] whitespace-nowrap [font-size:.8125rem] font-medium text-ink bg-lime rounded-full after:hidden [padding-inline:11px_4px]" style="--x: 73%; --y: 9%">
          <span>{{ places[2].name }}</span><i class="grid place-items-center w-[22px] h-[22px] rounded-full bg-card"><DrbIcon id="i-home" :size="12" /></i>
        </li>
        <li class="mthumb absolute left-[var(--x)] top-[var(--y)] mob:[left:min(var(--x),calc(100%_-_132px))] bg-[#ffffff38] rounded-[14px] [width:clamp(84px,7.5vw,124px)] p-[4px]" style="--x: 60%; --y: 16%">
          <img class="[aspect-ratio:4/3] object-cover bg-[#2a2a28] rounded-[11px] w-full" :src="places[0].img" width="2400" height="1792" alt="" loading="lazy" decoding="async" data-ph="" />
        </li>
        <li class="mchip mchip-lime absolute left-[var(--x)] top-[var(--y)] mob:[left:min(var(--x),calc(100%_-_132px))] flex items-center gap-[6px] h-[30px] whitespace-nowrap [font-size:.8125rem] font-medium text-ink bg-lime rounded-full after:hidden [padding-inline:4px_11px] phone:hidden" style="--x: 4%; --y: 54%">
          <i class="grid place-items-center w-[22px] h-[22px] rounded-full bg-card"><DrbIcon id="i-home" :size="12" /></i><span class="pr-0">{{ places[3].name }}</span>
        </li>
        <li class="mthumb absolute left-[var(--x)] top-[var(--y)] mob:[left:min(var(--x),calc(100%_-_132px))] bg-[#ffffff38] rounded-[14px] [width:clamp(84px,7.5vw,124px)] p-[4px] phone:hidden" style="--x: 11%; --y: 63%">
          <img class="[aspect-ratio:4/3] object-cover bg-[#2a2a28] rounded-[11px] w-full" :src="places[3].img" width="2400" height="1792" alt="" loading="lazy" decoding="async" data-ph="" />
        </li>
        <li class="mchip absolute left-[var(--x)] top-[var(--y)] mob:[left:min(var(--x),calc(100%_-_132px))] flex items-center gap-[6px] h-[30px] whitespace-nowrap [font-size:.8125rem] font-medium after:content-[''] after:[background:inherit] after:w-[8px] after:h-[8px] after:ml-[-4px] after:absolute after:bottom-[-4px] after:left-[50%] after:[rotate:45deg] text-[#fff] bg-[#5a5a57] rounded-[11px] [padding:0_11px] mob:hidden" style="--x: 89%; --y: 55%"><span>{{ places[4].name }}</span></li>
        <li class="mchip mchip-lime absolute left-[var(--x)] top-[var(--y)] mob:[left:min(var(--x),calc(100%_-_132px))] flex items-center gap-[6px] h-[30px] whitespace-nowrap [font-size:.8125rem] font-medium text-ink bg-lime rounded-full after:hidden [padding-inline:11px_4px]" style="--x: 76%; --y: 68%">
          <span>{{ places[5].name }}</span><i class="grid place-items-center w-[22px] h-[22px] rounded-full bg-card"><DrbIcon id="i-home" :size="12" /></i>
        </li>
        <li class="mthumb absolute left-[var(--x)] top-[var(--y)] mob:[left:min(var(--x),calc(100%_-_132px))] bg-[#ffffff38] rounded-[14px] [width:clamp(84px,7.5vw,124px)] p-[4px] mob:hidden" style="--x: 69%; --y: 76%">
          <img class="[aspect-ratio:4/3] object-cover bg-[#2a2a28] rounded-[11px] w-full" :src="places[5].img" width="2752" height="1536" alt="" loading="lazy" decoding="async" data-ph="" />
        </li>
        <li class="mchip absolute left-[var(--x)] top-[var(--y)] mob:[left:min(var(--x),calc(100%_-_132px))] flex items-center gap-[6px] h-[30px] whitespace-nowrap [font-size:.8125rem] font-medium after:content-[''] after:[background:inherit] after:w-[8px] after:h-[8px] after:ml-[-4px] after:absolute after:bottom-[-4px] after:left-[50%] after:[rotate:45deg] text-[#fff] bg-[#5a5a57] rounded-[11px] [padding:0_11px] mob:hidden" style="--x: 17%; --y: 84%"><span>{{ places[0].name }}</span></li>
        <li class="mchip absolute left-[var(--x)] top-[var(--y)] mob:[left:min(var(--x),calc(100%_-_132px))] flex items-center gap-[6px] h-[30px] whitespace-nowrap [font-size:.8125rem] font-medium after:content-[''] after:[background:inherit] after:w-[8px] after:h-[8px] after:ml-[-4px] after:absolute after:bottom-[-4px] after:left-[50%] after:[rotate:45deg] text-[#fff] bg-[#5a5a57] rounded-[11px] [padding:0_11px] mob:hidden" style="--x: 9%; --y: 91%"><span>{{ places[1].name }}</span></li>
        <li class="mchip absolute left-[var(--x)] top-[var(--y)] mob:[left:min(var(--x),calc(100%_-_132px))] flex items-center gap-[6px] h-[30px] whitespace-nowrap [font-size:.8125rem] font-medium after:content-[''] after:[background:inherit] after:w-[8px] after:h-[8px] after:ml-[-4px] after:absolute after:bottom-[-4px] after:left-[50%] after:[rotate:45deg] text-[#fff] bg-[#5a5a57] rounded-[11px] [padding:0_11px] mob:hidden" style="--x: 87%; --y: 90%"><span>{{ places[2].name }}</span></li>
      </ul>

      <div class="map-copy z-[2] absolute inset-0 grid justify-items-center [place-content:center] text-center [padding:var(--gutter)] pointer-events-none [&>*]:pointer-events-auto">
        <h2 class="h2" id="explore-title" data-rise>Explore destinations</h2>
        <p class="max-w-[34ch] text-on-dark-dim [font-size:var(--fs-sm)] [margin:18px_0_30px]" data-rise>Jump into a destination, from city lofts to cliffside villas, and start where your trip begins.</p>
        <div class="map-cta relative" data-rise>
          <span
            class="pulse absolute bottom-[-14px] left-[-30px] w-[14px] h-[14px] rounded-full bg-lime before:content-[''] before:absolute before:inset-0 before:rounded-full before:bg-lime before:[animation:2.4s_cubic-bezier(.2,.7,.3,1)_infinite_ring] after:content-[''] after:absolute after:inset-0 after:rounded-full after:bg-lime after:[animation:2.4s_cubic-bezier(.2,.7,.3,1)_infinite_ring] after:[animation-delay:1.2s]"
            aria-hidden="true"
          ></span>
          <a class="btn btn-light" href="#contact">Browse stays</a>
        </div>
      </div>
    </div>
  </section>
</template>
