<script setup>
// Brand panel for auth pages. Decor is ported from drBeen's ShapeLayer and FloatingIcons.
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  lead: { type: String, default: '' },
})
</script>

<template>
  <section class="auth-panel" aria-labelledby="auth-panel-title">
    <div class="auth-panel__decor" aria-hidden="true">
      <span class="auth-panel__ring auth-panel__ring--a" />
      <span class="auth-panel__ring auth-panel__ring--b" />
      <span class="auth-panel__disc" />
      <span class="auth-panel__tile">
        <Icon name="fa6-solid:house" aria-hidden="true" />
      </span>
    </div>

    <div class="auth-panel__body">
      <p v-if="eyebrow" class="auth-panel__eyebrow">{{ eyebrow }}</p>
      <h1 id="auth-panel-title" class="auth-panel__title">{{ title }}</h1>
      <p v-if="lead" class="auth-panel__lead">{{ lead }}</p>
    </div>

    <div v-if="$slots.default" class="auth-panel__footer">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.auth-panel {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: 560px;
  padding: clamp(28px, 3.2vw, 56px);
  border-radius: var(--r-md);
  background: var(--brand-gradient);
  color: #fff;
  font-family: var(--font);
}
.auth-panel__decor {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
.auth-panel__ring,
.auth-panel__disc {
  position: absolute;
  border-radius: 50%;
}
.auth-panel__ring {
  border: 2px solid rgb(255 255 255 / 0.22);
}
.auth-panel__ring--a { width: 260px; height: 260px; right: -70px; top: -80px; }
.auth-panel__ring--b { width: 150px; height: 150px; left: -40px; top: 42%; border-color: rgb(255 255 255 / 0.15); }
.auth-panel__disc { width: 320px; height: 320px; right: -120px; bottom: -140px; background: var(--brand-deep); opacity: 0.35; }
.auth-panel__tile {
  position: absolute;
  left: 12%;
  top: 16%;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 17px;
  background: rgb(255 255 255 / 0.15);
  backdrop-filter: blur(4px);
  font-size: 1.25rem;
}
.auth-panel__body {
  position: relative;
  z-index: 1;
  margin-top: auto;
}
.auth-panel__eyebrow {
  margin: 0;
  font-size: var(--fs-xs);
  display: inline-flex;
  align-items: center;
  height: 2rem;
  padding: 0 0.75rem;
  border: 1px solid #ffffff40;
  border-radius: 9999px;
  background: #ffffff26;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #fff;
}
.auth-panel__title {
  margin: 0.75rem 0 0;
  font-size: var(--fs-h3);
  font-weight: 700;
  line-height: 1.15;
  color: #fff;
}
.auth-panel__lead {
  max-width: 34ch;
  line-height: 1.6;
  margin: 0.75rem 0 0;
  font-size: var(--fs-md);
  color: var(--on-dark-dim);
}
.auth-panel__footer {
  position: relative;
  z-index: 1;
  padding-top: 2rem;
}
@media (max-width: 767px) {
  .auth-panel { display: none; }
}
</style>
