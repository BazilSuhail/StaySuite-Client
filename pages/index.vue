<script setup>
import { ref } from 'vue'
import DrbSprite from '../components/home/DrbSprite.vue'
import Hero from '../components/home/Hero.vue'
import Intro from '../components/home/Intro.vue'
import HowItWorks from '../components/home/HowItWorks.vue'
import KeepMore from '../components/home/KeepMore.vue'
import Homes from '../components/home/Homes.vue'
import Explore from '../components/home/Explore.vue'
import Stories from '../components/home/Stories.vue'
import Faq from '../components/home/Faq.vue'
import Closing from '../components/home/Closing.vue'
import Band from '../components/home/Band.vue'
import { useDrbMotion } from '../composables/useDrbMotion'

useHead({
  title: 'StaySuite',
  meta: [
    {
      name: 'description',
      content: 'StaySuite is a property rental platform: guests book stays and save favourite listings, hosts manage listings and reservations from a dashboard.',
    },
  ],
})

const root = ref(null)
useDrbMotion(root)
</script>

<template>
  <div ref="root" class="drb">
    <DrbSprite />
    <main id="main">
      <Hero />
      <Intro />
      <HowItWorks />
      <KeepMore />
      <Homes />
      <Explore />
      <Stories />
      <Faq />
      <Closing />
      <Band />
    </main>
  </div>
</template>

<style scoped>
/* Home page uses the rose/red accent instead of the blue brand tokens. */
.drb {
  --brand: #be123c;
  --brand-deep: #881337;
  --lime: #fb7185;
  --lime-soft: #ffe4e6;
  --lime-hover: #fda4af;
  background: #f1f5f9;
  display: flow-root; /* stops the hero's top margin collapsing out and leaving white above */
  --brand-gradient: linear-gradient(135deg, #881337 0%, #be123c 48%, #fb7185 100%);
}
</style>
