<template>
  <section
    class="how [padding:0_var(--frame)] lg:max-w-300 lg:mx-auto"
    id="how"
    aria-labelledby="how-title"
  >
    <div class="how-card min-h-[80vh] [padding-top:var(--sec)] rounded-[var(--r-lg)] bg-dark text-on-dark relative overflow-hidden mob:pb-[28px]">
      <div class="how-head text-center [padding-inline:var(--gutter)]">
        <h2 class="h2" id="how-title" data-rise="">
          Booking a stay, made simple
        </h2>
        <p
          class="text-on-dark-dim [font-size:var(--fs-sm)] mt-[14px]"
          data-rise=""
        >
          Search. Book. Check in. Three steps from idea to keys in hand.
        </p>
      </div>

      <div
        class="how-stage relative [width:min(60%,820px)] [margin:clamp(40px,5vw,72px)_auto_0] mob:w-[min(88%,520px)]"
        data-how=""
      >
        <div
          ref="frame"
          class="how-frame relative min-[821px]:h-[140vh] mob:aspect-[3/4] mob:w-full"
        >
          <svg
            ref="svg"
            class="pointer-events-none absolute inset-0 z-[1] block h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <path
              ref="path"
              fill="none"
              stroke="#fb7185"
              stroke-width="30"
              stroke-linejoin="round"
              stroke-linecap="round"
            />
          </svg>
          <figure
            class="thumb absolute z-[2] left-[var(--x)] top-[var(--y)] mob:left-[var(--mx,var(--x))] mob:top-[var(--my,var(--y))] bg-lime rounded-[19px] w-[clamp(110px,10vw,160px)] p-[5px]"
            data-float=".7"
            data-rot="4"
            style="--x: 66%; --y: 14%; --mx: 66%; --my: 5%"
          >
            <img
              class="[aspect-ratio:4/3] object-cover bg-ph rounded-[13px] w-full"
              :src="AIRBNB_IMAGES[3]"
              width="2400"
              height="1792"
              alt="Lounge with a media wall and a low sofa"
              loading="lazy"
              decoding="async"
              data-ph=""
            />
          </figure>
          <figure
            class="avatar absolute z-[2] left-[var(--x)] top-[var(--y)] mob:left-[var(--mx,var(--x))] mob:top-[var(--my,var(--y))] [aspect-ratio:1] bg-lime rounded-full w-[clamp(64px,6.2vw,100px)] p-[4px]"
            data-float="1.5"
            data-rot="0"
            style="--x: 84%; --y: 66%; --mx: 80%; --my: 42%"
          >
            <img
              class="object-cover bg-ph rounded-full w-full h-full"
              :src="AIRBNB_IMAGES[11]"
              width="2400"
              height="1792"
              alt="Host smiling behind a laptop"
              loading="lazy"
              decoding="async"
              data-ph=""
            />
          </figure>
          <figure
            class="thumb thumb-sm absolute z-[2] left-[var(--x)] top-[var(--y)] mob:left-[var(--mx,var(--x))] mob:top-[var(--my,var(--y))] bg-lime rounded-[19px] w-[clamp(96px,8.5vw,140px)] p-[5px]"
            data-float="1.25"
            data-rot="-3"
            style="--x: 6%; --y: 76%; --mx: 2%; --my: 58%"
          >
            <img
              class="[aspect-ratio:4/3]  object-cover bg-ph rounded-[13px] w-full"
              :src="AIRBNB_IMAGES[7]"
              width="2752"
              height="3000"
              alt="Bright kitchen with an oak island"
              loading="lazy"
              decoding="async"
              data-ph=""
            />
          </figure>
          <span
            class="chip chip-lime pin absolute z-[2] left-[var(--x)] top-[var(--y)] mob:left-[var(--mx,var(--x))] mob:top-[var(--my,var(--y))]"
            data-float=".6"
            data-rot="0"
            style="--x: 60%; --y: 92%; --mx: 44%; --my: 70%"
          >
            <span
              class="pin-dot absolute top-[50%] left-[-26px] mt-[-7px] w-[14px] h-[14px] rounded-full bg-lime before:content-[''] before:absolute before:inset-0 before:rounded-full before:bg-lime before:[animation:2.4s_cubic-bezier(.2,.7,.3,1)_infinite_ring]"
              aria-hidden="true"
            ></span>
            Book on your terms <span class="chip-ic"><DrbIcon id="i-pin" :size="13" /></span>
          </span>
        </div>

        <article
          class="fcard fcard-lime absolute z-[2] left-[var(--x)] top-[var(--y)] mob:relative mob:top-auto mob:left-auto mob:w-full mob:mt-[-16%] w-[clamp(230px,20vw,330px)] bg-lime rounded-[22px] p-[clamp(18px,1.4vw,24px)] [box-shadow:var(--shadow)] text-ink"
          data-float="1.1"
          data-rot="-6"
          style="--x: 0%; --y: 2%"
        >
          <h3 class="[letter-spacing:-.02em] [font-size:clamp(1.1rem,.9rem_+_.5vw,1.4rem)] font-medium [line-height:1.15]">
            Search Stays
          </h3>
          <p class="[color:#881337] [margin:10px_0_16px] [font-size:.9375rem]">
            Filter by dates, guests and price in seconds.
          </p>
          <NuxtLink
            class="more flex items-center gap-[6px] pt-[12px] [border-top:1px_solid_#0000001f] [font-size:.9375rem] font-medium [&_svg]:[transition:translate_.25s] hover:[&_svg]:[translate:4px]"
            to="/staysuite"
          >
            Browse stays <DrbIcon id="i-arrow" :size="14" />
          </NuxtLink>
        </article>

        <article
          class="fcard absolute z-[2] left-[var(--x)] top-[var(--y)] mob:relative mob:top-auto mob:left-auto mob:w-full mob:mt-[12px] w-[clamp(230px,20vw,330px)] text-ink bg-[#fffffff5] rounded-[22px] p-[clamp(18px,1.4vw,24px)] [box-shadow:var(--shadow)]"
          data-float="1.35"
          data-rot="-5"
          style="--x: 30%; --y: 30%"
        >
          <h3 class="[letter-spacing:-.02em] [font-size:clamp(1.1rem,.9rem_+_.5vw,1.4rem)] font-medium [line-height:1.15]">
            Book Instantly
          </h3>
          <p class="text-dim [margin:10px_0_16px] [font-size:.9375rem]">
            Pay securely and get confirmed by your host.
          </p>
          <NuxtLink
            class="more flex items-center gap-[6px] pt-[12px] [border-top:1px_solid_#0000001f] [font-size:.9375rem] font-medium [&_svg]:[transition:translate_.25s] hover:[&_svg]:[translate:4px]"
            to="#homes"
          >
            See featured stays <DrbIcon id="i-arrow" :size="14" />
          </NuxtLink>
        </article>

        <article
          class="fcard absolute z-[2] left-[var(--x)] top-[var(--y)] mob:relative mob:top-auto mob:left-auto mob:w-full mob:mt-[12px] w-[clamp(230px,20vw,330px)] text-ink bg-[#fffffff5] rounded-[22px] p-[clamp(18px,1.4vw,24px)] [box-shadow:var(--shadow)]"
          data-float=".9"
          data-rot="5"
          style="--x: 50%; --y: 52%"
        >
          <h3 class="[letter-spacing:-.02em] [font-size:clamp(1.1rem,.9rem_+_.5vw,1.4rem)] font-medium [line-height:1.15]">
            Check In Smoothly
          </h3>
          <p class="text-dim [margin:10px_0_16px] [font-size:.9375rem]">
            Arrival details land in your inbox before you travel.
          </p>
          <NuxtLink
            class="more flex items-center gap-[6px] pt-[12px] [border-top:1px_solid_#0000001f] [font-size:.9375rem] font-medium [&_svg]:[transition:translate_.25s] hover:[&_svg]:[translate:4px]"
            to="/staysuite"
          >
            Find your stay <DrbIcon id="i-arrow" :size="14" />
          </NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import DrbIcon from './DrbIcon.vue'
import { AIRBNB_IMAGES } from '@/assets/images'

const frame = ref(null)
const svg = ref(null)
const path = ref(null)

// Rounded zig-zag that fills a w x h box: corners are quadratic curves.
// Bleeds past both sides so the stroke runs off the stage.
function zigzagPath(w, h, bleed) {
  const rows = 2
  const left = -bleed
  const right = w + bleed
  const step = h / rows
  const pts = []
  for (let i = 0; i <= rows; i++) {
    pts.push([i % 2 === 0 ? left : right, i * step])
  }
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const m0 = mid(pts[0], pts[1])
  let d = `M ${pts[0][0]} ${pts[0][1]} L ${m0[0]} ${m0[1]}`
  for (let i = 1; i < rows; i++) {
    const c = pts[i]
    const m = mid(pts[i], pts[i + 1])
    d += ` Q ${c[0]} ${c[1]} ${m[0]} ${m[1]}`
  }
  d += ` L ${pts[rows][0]} ${pts[rows][1]}`
  return d
}

// Match the SVG's pixel box to the frame so the stroke is never stretched.
function build() {
  const w = frame.value.clientWidth
  const h = frame.value.clientHeight
  const mobile = w < 600
  svg.value.setAttribute('viewBox', `0 0 ${w} ${h}`)
  path.value.setAttribute('d', zigzagPath(w, h, mobile ? 40 : 150))
  path.value.style.strokeWidth = mobile ? '12' : '30'
  path.value.style.strokeDasharray = `${path.value.getTotalLength()}`
}

onMounted(() => {
  build()
  window.addEventListener('resize', build)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', build)
})
</script>
