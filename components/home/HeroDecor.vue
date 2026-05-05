<template>
  <div class="hero-decor" aria-hidden="true">
    <span class="ring ring-a" />
    <span class="ring ring-b" />
    <span class="blob" />
    <span class="float" style="left: 7%; top: 16%; --dur: 6s; --delay: -1s">
      <Icon name="fa6-solid:house" />
    </span>
    <span class="float" style="left: 86%; top: 20%; --dur: 8s; --delay: -3s">
      <Icon name="fa6-solid:key" />
    </span>
    <span class="float" style="left: 80%; top: 70%; --dur: 9s; --delay: -5s">
      <Icon name="fa6-solid:map-location-dot" />
    </span>
    <span class="float" style="left: 12%; top: 74%; --dur: 7.5s; --delay: -2s">
      <Icon name="fa6-solid:umbrella-beach" />
    </span>
  </div>
</template>

<style scoped>
.hero-decor {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 1;
}

.ring,
.blob {
  position: absolute;
  border-radius: 50%;
}

.ring {
  border: 2px solid var(--lime);
}

.ring-a {
  width: 140px;
  height: 140px;
  right: 6%;
  top: -40px;
  opacity: 0.35;
}

.ring-b {
  width: 70px;
  height: 70px;
  left: 6%;
  bottom: 14%;
  opacity: 0.25;
}

.blob {
  width: 260px;
  height: 260px;
  right: -80px;
  bottom: -120px;
  background: var(--lime);
  opacity: 0.12;
}

.float {
  position: absolute;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 17px;
  background: rgb(255 255 255 / 0.15);
  color: var(--on-dark);
  font-size: 22px;
  backdrop-filter: blur(4px);
  animation: drift var(--dur, 7s) ease-in-out var(--delay, 0s) infinite;
}

@keyframes drift {
  0%,
  100% {
    transform: translateY(-10px);
  }
  50% {
    transform: translateY(10px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .float {
    animation: none;
  }
}
</style>
