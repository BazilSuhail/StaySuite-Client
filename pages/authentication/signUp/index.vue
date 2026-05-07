<template>
  <main ref="pageRef" class="auth-page">
    <div class="auth-grid">
      <AuthPanel data-animate eyebrow="Join StaySuite" title="Create your account" lead="Stay, host, explore. Your next adventure starts here.">
        <p class="auth-switch">Stay, Host, Explore.</p>
      </AuthPanel>
      <section data-animate class="auth-card" aria-label="Create your account">
        <NuxtLink to="/" class="auth-logo">
          <img src="/logo.webp" alt="StaySuite" width="34" height="31" />
          <span>StaySuite</span>
        </NuxtLink>
        <SignUpForm />
      </section>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { gsap } from 'gsap'
import AuthPanel from '~/components/auth/AuthPanel.vue'
import SignUpForm from '~/components/auth/SignUpForm.vue'

const pageRef = ref(null)
let ctx

onMounted(() => {
  window.scrollTo(0, 0)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx = gsap.context(() => {
    gsap.from('[data-animate]', { y: 24, opacity: 0, duration: 0.6, ease: 'power2.out', stagger: 0.08 })
  }, pageRef.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  padding: 96px 16px 32px;
  background: var(--paper);
  font-family: var(--font);
  color: var(--ink);
  display: flex;
}
.auth-grid {
  width: min(100% - 2 * var(--gutter), var(--max));
  margin-inline: auto;
  display: grid;
  gap: clamp(12px, 1.2vw, 20px);
}
.auth-card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: var(--r-md);
  padding: 32px 24px;
  box-shadow: var(--shadow);
}
.auth-logo {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 20px;
  font-size: 22px;
  font-weight: 700;
  color: var(--ink);
  text-decoration: none;
}
.auth-switch {
  margin-top: 16px;
  font-size: 15px;
  color: rgba(255, 255, 255, 0.9);
}
@media (min-width: 768px) {
  .auth-page { padding-top: 104px; }
  .auth-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); min-height: 620px; }
  .auth-card { padding: clamp(28px, 3vw, 48px); }
}
.auth-page {
  --brand: #be123c;
  --brand-deep: #881337;
  --lime: #fb7185;
  background: #f1f5f9;
  --brand-gradient: linear-gradient(135deg, #881337 0%, #be123c 48%, #fb7185 100%);
}
@media (min-width: 1024px) {
  .auth-page { min-height: 100svh; padding: 24px 0; }
  .auth-grid { width: 90vw; max-width: none; min-height: calc(100svh - 48px); }
}
</style>
