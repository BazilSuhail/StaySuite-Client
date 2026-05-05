<template>
  <section
    class="intro wrap [padding-block:var(--sec)_calc(var(--sec)_*_.85)] lg:max-w-300 lg:mx-auto"
    aria-labelledby="intro-lead"
  >
    <p
      class="intro-lead [max-width:23em] [font-size:var(--fs-lead)] [letter-spacing:-.025em] [line-height:1.16]"
      id="intro-lead"
      data-fill=""
    >
      <template v-for="(word, i) in words" :key="i"
        >{{ i > 0 ? " " : "" }}<span class="word">{{ word }}</span></template
      >
    </p>
    <div class="intro-row grid [grid-template-columns:1.4fr_1fr] items-start gap-[40px] [margin-top:clamp(48px,6vw,96px)] mob:[grid-template-columns:1fr] mob:gap-[56px]">
      <div class="pills flex [gap:clamp(8px,1vw,16px)] pt-[18px] mob:w-full">
        <figure
          class="pill relative [aspect-ratio:1.5] w-[clamp(150px,17vw,300px)] mob:w-[calc(50%_-_6px)]"
          data-pill=""
        >
          <div class="pill-ph absolute inset-0 overflow-hidden bg-ph rounded-[18px]">
            <img
              class="object-cover w-full h-full"
              :src="pillImg"
              :srcset="`${pillImg} 800w, ${pillImg} 1600w`"
              sizes="(max-width: 820px) 46vw, 17vw"
              width="2400"
              height="1792"
              alt="Living room with a sofa, a timber ceiling and tall windows"
              loading="lazy"
              decoding="async"
              data-ph=""
            />
          </div>
          <span
            class="chip chip-lime pill-badge pill-badge-tl z-[2] absolute top-[-18px] left-0"
            data-pop=""
          >
            Live availability <span class="chip-ic"><DrbIcon id="i-home" :size="13" /></span>
          </span>
        </figure>
        <figure
          class="pill relative [aspect-ratio:1.5] w-[clamp(150px,17vw,300px)] mob:w-[calc(50%_-_6px)]"
          data-pill=""
        >
          <div class="pill-ph absolute inset-0 overflow-hidden bg-ph rounded-[18px]">
            <div class="pill-ph absolute inset-0 overflow-hidden bg-ph [border-radius:18px]">
              <img
                class="object-cover w-full h-full"
                :src="pillImg2"
                :srcset="`${pillImg2} 800w, ${pillImg2} 1600w`"
                sizes="(max-width: 820px) 46vw, 17vw"
                width="2400"
                height="1792"
                alt="Living room with a sofa, a timber ceiling and tall windows"
                loading="lazy"
                decoding="async"
                data-ph=""
              />
            </div>
          </div>
          <span
            class="pill-round z-[2] absolute bottom-[8%] right-[4%] grid place-items-center w-[44px] h-[44px] rounded-full bg-card [box-shadow:var(--shadow)]"
            data-pop=""
          >
            <DrbIcon id="i-chart" :size="16" />
          </span>
          <span
            class="chip chip-dark pill-badge pill-badge-b z-[2] absolute bottom-[-20px] left-[22%] [box-shadow:var(--shadow)] mob:left-auto mob:right-0"
            data-pop=""
          >
            <DrbIcon id="i-building" :size="14" /> 800+ stays listed
          </span>
        </figure>
      </div>
      <p
        class="intro-aside max-w-[30ch] [font-size:var(--fs-sm)] justify-self-end mob:justify-self-start"
        data-rise=""
      >
        One login for every stay, booking and message. Built for travellers and hosts who plan between trips.
      </p>
    </div>
    <ul
      class="stats grid [grid-template-columns:repeat(4,1fr)] [gap:clamp(20px,3vw,48px)] [margin-top:clamp(72px,8vw,128px)] mob:[grid-template-columns:1fr_1fr] mob:[row-gap:40px]"
      aria-label="StaySuite in numbers"
    >
      <li class="stat relative pt-[22px]">
        <span
          class="stat-rule absolute [inset:0_0_auto] h-px bg-ink [transform-origin:0]"
          aria-hidden="true"
        ></span>
        <p
          class="stat-n [letter-spacing:-.045em] [font-variant-numeric:tabular-nums] [font-size:clamp(2.2rem,1.4rem_+_2.4vw,3.8rem)] font-medium [line-height:1]"
          data-count="800"
          data-suffix="+"
          aria-hidden="true"
        >
          800+
        </p>
        <span class="sr-only [clip:rect(0_0_0_0)] whitespace-nowrap border-0 w-px h-px m-[-1px] p-0 absolute overflow-hidden">
          800+
        </span>
        <p class="stat-l max-w-[22ch] [font-size:var(--fs-sm)] text-dim mt-[12px]">
          stays listed across the platform
        </p>
      </li>
      <li class="stat relative pt-[22px]">
        <span
          class="stat-rule absolute [inset:0_0_auto] h-px bg-ink [transform-origin:0]"
          aria-hidden="true"
        ></span>
        <p
          class="stat-n [letter-spacing:-.045em] [font-variant-numeric:tabular-nums] [font-size:clamp(2.2rem,1.4rem_+_2.4vw,3.8rem)] font-medium [line-height:1]"
          aria-hidden="true"
        >
          4.8
        </p>
        <span class="sr-only [clip:rect(0_0_0_0)] whitespace-nowrap border-0 w-px h-px m-[-1px] p-0 absolute overflow-hidden">
          4.8
        </span>
        <p class="stat-l max-w-[22ch] [font-size:var(--fs-sm)] text-dim mt-[12px]">
          average rating from guest reviews
        </p>
      </li>
      <li class="stat relative pt-[22px]">
        <span
          class="stat-rule absolute [inset:0_0_auto] h-px bg-ink [transform-origin:0]"
          aria-hidden="true"
        ></span>
        <p
          class="stat-n [letter-spacing:-.045em] [font-variant-numeric:tabular-nums] [font-size:clamp(2.2rem,1.4rem_+_2.4vw,3.8rem)] font-medium [line-height:1]"
          aria-hidden="true"
        >
          24/7
        </p>
        <span class="sr-only [clip:rect(0_0_0_0)] whitespace-nowrap border-0 w-px h-px m-[-1px] p-0 absolute overflow-hidden">
          24/7
        </span>
        <p class="stat-l max-w-[22ch] [font-size:var(--fs-sm)] text-dim mt-[12px]">
          access from any browser or phone
        </p>
      </li>
      <li class="stat relative pt-[22px]">
        <span
          class="stat-rule absolute [inset:0_0_auto] h-px bg-ink [transform-origin:0]"
          aria-hidden="true"
        ></span>
        <p
          class="stat-n [letter-spacing:-.045em] [font-variant-numeric:tabular-nums] [font-size:clamp(2.2rem,1.4rem_+_2.4vw,3.8rem)] font-medium [line-height:1]"
          aria-hidden="true"
        >
          Instant
        </p>
        <span class="sr-only [clip:rect(0_0_0_0)] whitespace-nowrap border-0 w-px h-px m-[-1px] p-0 absolute overflow-hidden">
          Instant
        </span>
        <p class="stat-l max-w-[22ch] [font-size:var(--fs-sm)] text-dim mt-[12px]">
          confirmation from your host
        </p>
      </li>
    </ul>
  </section>
</template>

<script setup>
import DrbIcon from './DrbIcon.vue'
import { AIRBNB_IMAGES } from '@/assets/images'

const words = [
  'StaySuite',
  'turns',
  'messy',
  'searches',
  'into',
  'short,',
  'clear',
  'shortlists,',
  'so',
  'you',
  'see',
  'the',
  'right',
  'stay',
  'first',
  'and',
  'book',
  'it',
  'with',
  'confidence.',
]

const pillImg = AIRBNB_IMAGES[0]
const pillImg2 = AIRBNB_IMAGES[5]
</script>
