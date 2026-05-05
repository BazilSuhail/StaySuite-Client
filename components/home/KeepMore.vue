<script setup>
import DrbIcon from './DrbIcon.vue'
import { AIRBNB_IMAGES } from '@/assets/images'

const TPANEL = 'tpanel isolate absolute [inset:0] overflow-hidden flex flex-col justify-between [padding:clamp(24px,2.6vw,44px)] mobred:relative mobred:[border-radius:var(--r-md)] mobred:[gap:40px] mobred:[min-height:300px] tab:[aspect-ratio:auto] tab:[min-height:340px] widered:[aspect-ratio:auto] widered:[min-height:440px]'
const TFOOT = 'tpanel-foot grid [grid-template-columns:auto_1fr] [align-items:end] gap-[24px] mobred:[grid-template-columns:1fr]'
const TFOOT_P = '[max-width:32ch] [font-size:var(--fs-sm)] [justify-self:end] mobred:[justify-self:start]'
const TH3 = 'max-w-[15ch] [font-size:var(--fs-h3)] [letter-spacing:-.03em] font-normal [line-height:1.12]'
const COUNT = 'count flex gap-[4px] [font-size:.75rem] [font-weight:500]'
const COUNT_SPAN = 'grid place-items-center border rounded-[50%] w-[32px] h-[32px]'
const MPANEL = 'mpanel isolate absolute [inset:0] overflow-hidden bg-ph mobred:relative mobred:[border-radius:var(--r-md)] mobred:[aspect-ratio:1] tab:[aspect-ratio:auto] tab:[min-height:340px] widered:[aspect-ratio:auto] widered:[min-height:440px]'
const MIMG = 'object-cover w-full h-full'
const CHIP_GLASS_POS = 'chip chip-glass mpanel-chip z-[2] absolute [bottom:18px] [right:18px]'
</script>

<template>
  <section class="save wrap [padding-block:var(--sec)_calc(var(--sec)*.7)] lg:max-w-300 lg:mx-auto" id="save" aria-labelledby="save-title">
    <div class="save-in" data-save>
      <div class="save-head text-center">
        <h2 class="h2" id="save-title" data-rise>How StaySuite works</h2>
        <p class="[max-width:30ch] [font-size:var(--fs-sm)] [margin:16px_auto_0]" data-rise>Browse verified stays, book in a few taps and host with tools built for you.</p>
      </div>

      <div class="deck grid relative [grid-template-columns:1fr_1fr] gap-[12px] [height:clamp(380px,100svh_-_320px,600px)] [margin-top:clamp(36px,4vw,60px)] mobred:flex mobred:flex-col mobred:gap-[12px] mobred:[height:auto] tab:grid tab:[grid-template-columns:1fr_1fr] widered:grid widered:[grid-template-columns:1fr_1fr]" data-deck>
        <div class="deck-col deck-text relative overflow-hidden [border-radius:var(--r-md)] bg-ph mobred:contents" data-deck-text>
          <article :class="[TPANEL, 'tpanel-lime bg-lime-soft mobred:[order:1]']">
            <h3 :class="TH3">Find the right stay, not just any stay.</h3>
            <div :class="TFOOT">
              <p :class="COUNT" aria-label="Step 1 of 3"><span :class="COUNT_SPAN + ' border-ink'">01</span><span :class="COUNT_SPAN + ' text-dim [border-color:#0003]'">03</span></p>
              <p :class="TFOOT_P">Filter by place, price and amenities to see homes that truly fit your trip.</p>
            </div>
          </article>
          <article :class="[TPANEL, 'tpanel-grey bg-grey-soft mobred:[order:3]']">
            <h3 :class="TH3">Book with confidence as you go.</h3>
            <div :class="TFOOT">
              <p :class="COUNT" aria-label="Step 2 of 3"><span :class="COUNT_SPAN + ' border-ink'">02</span><span :class="COUNT_SPAN + ' text-dim [border-color:#0003]'">03</span></p>
              <p :class="TFOOT_P">Clear prices and house rules are shown before you confirm each booking.</p>
            </div>
          </article>
          <article :class="[TPANEL, 'tpanel-lime bg-lime-soft mobred:[order:5]']">
            <h3 :class="TH3">Manage your trips on any device, any time.</h3>
            <div :class="TFOOT">
              <p :class="COUNT" aria-label="Step 3 of 3"><span :class="COUNT_SPAN + ' border-ink'">03</span><span :class="COUNT_SPAN + ' text-dim [border-color:#0003]'">03</span></p>
              <p :class="TFOOT_P">Save favourite stays, pick up where you left off, and check bookings on the bus, at the airport or at home.</p>
            </div>
          </article>
        </div>

        <div class="deck-col deck-media relative overflow-hidden [border-radius:var(--r-md)] bg-ph z-[2] mobred:contents" data-deck-media>
          <figure :class="[MPANEL, 'mobred:[order:2]']">
            <img :src="AIRBNB_IMAGES[6]" :srcset="`${AIRBNB_IMAGES[6]} 800w, ${AIRBNB_IMAGES[6]} 1400w`" sizes="(max-width: 820px) 92vw, 46vw" width="2048" height="2048" alt="Smiling man in glasses looking at a home listing on his phone" loading="lazy" decoding="async" data-ph :class="MIMG">
            <div class="mini z-[2] bg-card [width:clamp(150px,32%,220px)] [box-shadow:var(--shadow)] rounded-[19px] [padding:6px_6px_9px] absolute [top:30%] [left:9%]" aria-hidden="true">
              <span class="mini-chat bg-lime rounded-[50%] grid place-items-center w-[40px] h-[40px] absolute [top:-18px] [left:-16px]"><DrbIcon id="i-chat" :size="16" /></span>
              <img :src="AIRBNB_IMAGES[7]" width="2400" height="1792" alt="" loading="lazy" decoding="async" data-ph class="[aspect-ratio:16/10] object-cover bg-ph rounded-[13px] w-full">
              <p class="mini-price flex justify-between items-center [margin:8px_4px_0] [font-size:.8125rem] [font-weight:600]">Cliffside villa <DrbIcon id="i-heart" :size="12" /></p>
              <p class="mini-specs text-dim [margin:1px_4px_0] [font-size:.6875rem]">Sea view · 4 guests</p>
            </div>
            <span :class="CHIP_GLASS_POS"><DrbIcon id="i-tag" :size="14" /> Photo tours</span>
          </figure>
          <figure :class="[MPANEL, 'mobred:[order:4]']">
            <img :src="AIRBNB_IMAGES[8]" :srcset="`${AIRBNB_IMAGES[8]} 800w, ${AIRBNB_IMAGES[8]} 1600w`" sizes="(max-width: 820px) 92vw, 46vw" width="2400" height="1792" alt="Cedar and glass family house lit up at dusk" loading="lazy" decoding="async" data-ph :class="MIMG">
            <span class="chip chip-lime mpanel-loc z-[2] absolute [top:16%] [right:12%]">Santorini <span class="chip-ic"><DrbIcon id="i-pin" :size="12" /></span></span>
            <span :class="CHIP_GLASS_POS"><DrbIcon id="i-bolt" :size="14" /> Book in 2 minutes</span>
          </figure>
          <figure :class="[MPANEL, 'mobred:[order:6]']">
            <img :src="AIRBNB_IMAGES[10]" :srcset="`${AIRBNB_IMAGES[10]} 800w, ${AIRBNB_IMAGES[10]} 1400w`" sizes="(max-width: 820px) 92vw, 46vw" width="1536" height="2752" alt="Looking up at an apartment tower with copper fins at dusk" loading="lazy" decoding="async" data-ph :class="MIMG">
            <div class="mpanel-inset z-[2] [aspect-ratio:3/4] [border:3px_solid_var(--card)] bg-ph rounded-[14px] [width:27%] absolute [top:9%] [right:10%] overflow-hidden"><img :src="AIRBNB_IMAGES[11]" width="1792" height="2400" alt="" loading="lazy" decoding="async" data-ph class="object-cover w-full h-full"></div>
            <span class="chip chip-lime mpanel-chip z-[2] absolute [bottom:18px] [right:18px]"><DrbIcon id="i-gift" :size="14" /> Start a booking</span>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>
