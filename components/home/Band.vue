<template>
  <section class="band relative pb-[clamp(16px,2vw,28px)] lg:max-w-300 lg:mx-auto" aria-label="StaySuite" data-band>
    <div class="band-marq flex items-center absolute inset-x-0 top-0 bottom-[clamp(16px,2vw,28px)] overflow-hidden" aria-hidden="true">
      <div class="band-track flex flex-none" data-marquee>
        <span v-for="n in 16" :key="n" :class="marqueeSpan">StaySuite</span>
      </div>
    </div>
    <div class="band-window wrap z-[1] relative h-[clamp(320px,42vw,740px)] mob:h-[clamp(300px,62vw,520px)]" data-window>
      <div class="band-clip absolute inset-0 overflow-hidden rounded-[var(--r-lg)] bg-ph" data-clip>
        <img class="band-img absolute inset-0 w-full h-full object-cover" src="/drbeen/images/drbeen.png" srcset="/drbeen/images/drbeen.png 1600w, /drbeen/images/drbeen.png 2400w" sizes="100vw" width="2400" height="1792" alt="A black gable house with a glass gable end in a sunlit meadow by a pine forest" loading="lazy" decoding="async" data-ph />
        <video class="band-video absolute inset-0 w-full h-full object-cover opacity-0 [transition:opacity_.8s] [&.is-playing]:opacity-100" data-src-sm="/drbeen/animations/band-sm.mp4" data-src-lg="/drbeen/animations/band-lg.mp4" muted loop playsinline autoplay preload="none" aria-hidden="true" tabindex="-1"></video>
      </div>
    </div>
  </section>
</template>

<script setup>
const marqueeSpan = "[letter-spacing:-.03em] [padding:0_.9em] [font-size:clamp(2rem,1.2rem_+_2.4vw,3.6rem)] leading-[1]"
</script>
