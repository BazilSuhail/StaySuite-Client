import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onMounted, onBeforeUnmount } from 'vue';


const HERO_KEYFRAMES = [.1302, .6884, .2552, .6803, .1288, .6887, .2538, .6804, .1273, .6887, .2525, .6804, .126, .6887, .2512, .6805, .1245, .6887, .2499, .6805, .123, .6887, .2485, .6806, .1217, .6889, .2471, .6807, .12, .689, .2456, .6807, .1185, .689, .2442, .6807, .1169, .689, .2427, .6808, .1152, .6891, .2412, .6808, .1135, .6892, .2397, .6808, .1121, .6892, .2382, .6809, .1103, .6892, .2366, .681, .1087, .6894, .235, .681, .1068, .6895, .2333, .6811, .1051, .6896, .2317, .6811, .1032, .6895, .23, .6811, .1014, .6895, .2282, .6811, .0996, .6897, .2264, .6812, .0976, .6898, .2246, .6811, .0956, .6898, .2228, .6812, .0937, .6898, .2209, .6812, .0916, .6897, .219, .6812, .0895, .6897, .2171, .6812, .0874, .6898, .2152, .6812, .0854, .6898, .2132, .6812, .0833, .6898, .2112, .6812, .0811, .6897, .2092, .6812, .0789, .6897, .2071, .6812, .0767, .6896, .2051, .6811, .0746, .6896, .203, .681, .0724, .6895, .2008, .6809, .0701, .6894, .1987, .6809, .068, .6894, .1967, .6808, .0658, .6894, .1946, .6808, .0636, .6893, .1926, .6806, .0615, .6892, .1904, .6806, .0592, .6891, .1884, .6805, .0569, .6891, .1862, .6804, .0548, .6889, .1841, .6803, .0526, .6888, .182, .6801, .0503, .6887, .1799, .68, .048, .6887, .1778, .6798, .0458, .6884, .1757, .6796, .0438, .6883, .1737, .6794, .0416, .6881, .1717, .6792, .0394, .6879, .1697, .679, .0374, .6877, .1677, .6788, .0353, .6875, .1659, .6786, .0334, .6874, .1639, .6784, .0313, .6872, .1621, .6782, .0294, .6871, .1602, .678, .0273, .687, .1583, .6778, .0254, .6867, .1564, .6776, .0234, .6865, .1546, .6774, .0214, .6863, .1527, .6773, .0193, .6862, .1509, .677, .0175, .6859, .149, .6768, .0155, .6858, .1472, .6766, .0135, .6856, .1454, .6764, .0116, .6855, .1435, .6763, .0096, .6854, .1417, .6761, .0076, .6852, .1399, .676, .0054, .685, .1379, .6758, .0037, .685, .1361, .6757, .0017, .6848, .1343, .6755, -2e-4, .6848, .1325, .6754, -.0022, .6847, .1306, .6753, -.0042, .6845, .1287, .6751, -.0063, .6844, .1267, .6749, -.0084, .6843, .1248, .6748, -.0105, .6842, .1229, .6747, -.0126, .6841, .1209, .6746, -.0147, .6841, .1189, .6745, -.0169, .6841, .1169, .6744, -.019, .6841, .1149, .6743, -.0213, .684, .1127, .6742, -.0236, .684, .1106, .6742, -.0259, .6839, .1084, .6741, -.0281, .6839, .1062, .6742, -.0306, .684, .104, .6742, -.033, .6842, .1017, .6742, -.0354, .6842, .0994, .6742, -.0379, .6842, .0972, .6742, -.0404, .6842, .0948, .6742, -.043, .6843, .0925, .6742, -.0456, .6844, .0901, .6742, -.0481, .6845, .0877, .6743, -.0507, .6846, .0853, .6743, -.0533, .6847, .0829, .6743, -.0561, .6847, .0804, .6743, -.0587, .6848, .0779, .6744, -.0613, .6848, .0755, .6744, -.0639, .6849, .0732, .6744, -.0665, .6852, .0707, .6746, -.0678, .685, .0695, .6746];

const SAVED_KEY = 'drbeen:saved';
const HERO_TAG_OFFSET = 10;
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';
const DESK_QUERY = '(min-width: 821px) and (min-height: 561px), (min-width: 821px) and (orientation: portrait)';
const MOB_QUERY = '(max-width: 820px), (max-height: 560px) and (orientation: landscape)';
const BACK_REST = { rotation: 9, x: 0, y: 0 };
const FRONT_REST = { rotation: -11, x: 0, y: 0 };
const noop = () => {};


function listen(target, type, handler, options) {
  target.addEventListener(type, handler, options);
  return () => target.removeEventListener(type, handler, options);
}

function onLoad(fn) {
  if (document.readyState === 'complete') {
    fn();
    return noop;
  }
  return listen(window, 'load', fn, { once: true });
}

function scrollToTarget(target, immediate, reduced) {
  target.scrollIntoView({ behavior: immediate || reduced ? 'auto' : 'smooth' });
}

function initErrorCapture(root, bag) {
  bag.push(listen(document, 'error', e => {
    const t = e.target;
    if ((t instanceof HTMLImageElement && t.hasAttribute('data-ph')) || t instanceof HTMLVideoElement) {
      t.classList.add('is-missing');
    }
  }, true));
  root.querySelectorAll('img[data-ph]').forEach(img => {
    if (img.complete && !img.naturalWidth) img.classList.add('is-missing');
  });
}

function initMenu() {
  // The navbar menus live in React (<Navbar />) and manage their own state.
  // Kept as a no-op so initAnchors still gets a closeMenu callback.
  return () => {};
}

function initAnchors(reduced, closeMenu, bag) {
  bag.push(listen(document, 'click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = document.getElementById(a.hash.slice(1));
    if (!target) return;
    e.preventDefault();
    closeMenu();
    scrollToTarget(target, false, reduced);
    history.replaceState(null, '', a.hash);
  }));
}

function initHeroTags(root, bag) {
  const heroImg = root.querySelector('.hero-img');
  const layer = root.querySelector('[data-hero-layer]');
  const video = root.querySelector('.hero-video');
  const tags = [...root.querySelectorAll('.ptag')];
  // The current hero (M.jsx) has no .ptag markers; nothing to place.
  if (!heroImg || !layer || !video || !tags.length) return { onVideoPlaying: noop };
  const setX = tags.map(el => gsap.quickSetter(el, 'x', 'px'));
  const setY = tags.map(el => gsap.quickSetter(el, 'y', 'px'));
  const setOpacity = tags.map(el => gsap.quickSetter(el, 'opacity'));
  const imgWidth = Number(heroImg.getAttribute('width'));
  const imgHeight = Number(heroImg.getAttribute('height'));
  let playing = false;

  const mapFor = (w, h) => {
    const lw = layer.offsetWidth;
    const lh = layer.offsetHeight;
    const scale = Math.max(lw / w, lh / h);
    const iw = w * scale;
    const ih = h * scale;
    const ox = (parseFloat(getComputedStyle(heroImg).getPropertyValue('--ox')) || 50) / 100;
    return (x, y) => [(lw - iw) * ox + x * iw, (lh - ih) / 2 + y * ih];
  };

  let mapImg = mapFor(imgWidth, imgHeight);
  let mapVideo = mapFor(16, 9);

  const place = (i, [x, y]) => {
    setX[i](x);
    setY[i](y - HERO_TAG_OFFSET);
    setOpacity[i](gsap.utils.clamp(0, 1, (x - 24) / 70));
  };

  const placeStill = () => {
    tags.forEach((el, i) => place(i, mapImg(Number(el.dataset.x), Number(el.dataset.y))));
  };

  const placeVideo = () => {
    const d = video.duration || 16;
    const half = d / 2;
    const t = video.currentTime % d;
    const r = (t < half ? t : d - t) / half * 8;
    const i = Math.min(r * 12, HERO_KEYFRAMES.length / 4 - 1.001);
    const a = Math.floor(i);
    const o = i - a;
    tags.forEach((_, e) => {
      const at = k => HERO_KEYFRAMES[a * 4 + e * 2 + k] + (HERO_KEYFRAMES[(a + 1) * 4 + e * 2 + k] - HERO_KEYFRAMES[a * 4 + e * 2 + k]) * o;
      place(e, mapVideo(at(0), at(1)));
    });
  };

  const refresh = () => {
    mapImg = mapFor(imgWidth, imgHeight);
    mapVideo = mapFor(video.videoWidth || 16, video.videoHeight || 9);
    if (playing) placeVideo();
    else placeStill();
  };

  const tick = () => {
    if (!video.paused) placeVideo();
  };

  gsap.set(tags, { left: 0, top: 0, xPercent: -50, yPercent: -100 });
  placeStill();
  bag.push(listen(window, 'resize', refresh));
  bag.push(() => gsap.ticker.remove(tick));

  return {
    onVideoPlaying() {
      playing = true;
      refresh();
      gsap.ticker.add(tick);
    }
  };
}


function initCarousel(root, reduced, bag) {
  const track = root.querySelector('[data-track]');
  const prev = root.querySelector('[data-prev]');
  const next = root.querySelector('[data-next]');
  const bar = root.querySelector('[data-bar]');
  if (!track || !prev || !next || !bar) return;
  const homes = [...track.querySelectorAll('[data-home]')];

  const sync = () => {
    const max = track.scrollWidth - track.clientWidth;
    const x = track.scrollLeft;
    const ratio = track.clientWidth / track.scrollWidth;
    gsap.set(bar, { scaleX: max > 0 ? ratio + (1 - ratio) * (x / max) : 1 });
    prev.disabled = x < 4;
    next.disabled = x > max - 4;
  };
  bag.push(listen(track, 'scroll', sync, { passive: true }));
  bag.push(listen(window, 'resize', sync));
  sync();
  bag.push(() => gsap.killTweensOf(bar));

  const step = () => (homes[0]?.offsetWidth ?? 0) + parseFloat(getComputedStyle(track).columnGap || '0');
  const page = dir => track.scrollBy({ left: dir * step(), behavior: reduced ? 'auto' : 'smooth' });
  bag.push(listen(prev, 'click', () => page(-1)));
  bag.push(listen(next, 'click', () => page(1)));

  let down = false;
  let dragged = false;
  let startX = 0;
  let startLeft = 0;
  bag.push(listen(track, 'pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('button')) return;
    down = true;
    dragged = false;
    startX = e.clientX;
    startLeft = track.scrollLeft;
  }));
  bag.push(listen(window, 'pointermove', e => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!dragged && Math.abs(dx) > 5) {
      dragged = true;
      track.classList.add('is-drag');
    }
    if (dragged) track.scrollLeft = startLeft - dx;
  }));
  bag.push(listen(window, 'pointerup', () => {
    if (!down) return;
    down = false;
    track.classList.remove('is-drag');
  }));
  bag.push(listen(track, 'click', e => {
    if (!dragged) return;
    e.preventDefault();
    e.stopPropagation();
    dragged = false;
  }, true));
  bag.push(listen(track, 'dragstart', e => e.preventDefault()));

  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(SAVED_KEY) ?? '[]');
  } catch {}

  for (const btn of track.querySelectorAll('[data-save-home]')) {
    const name = btn.getAttribute('aria-label');
    btn.setAttribute('aria-pressed', String(saved.includes(name)));
    bag.push(listen(btn, 'click', () => {
      const on = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(on));
      saved = on ? [...saved, name] : saved.filter(n => n !== name);
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
      } catch {}
      if (!reduced) {
        gsap.fromTo(btn.querySelector('svg'), { scale: on ? 0.5 : 1.2 }, {
          scale: 1,
          duration: 0.5,
          ease: on ? 'back.out(3.5)' : 'power2.out'
        });
      }
    }));
  }
}

function initFaq(root, reduced, bag) {
  let frame = 0;
  const scheduleRefresh = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => ScrollTrigger.refresh());
  };
  for (const item of root.querySelectorAll('.qa')) {
    bag.push(listen(item, 'toggle', () => {
      scheduleRefresh();
      if (item.open && !reduced) {
        const body = item.querySelector('.qa-a');
        if (body) {
          gsap.fromTo(body, { opacity: 0, y: -8 }, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power3.out'
          });
        }
      }
    }));
  }
  bag.push(() => cancelAnimationFrame(frame));
}

function lazyVideo(video, trigger, onPlaying, reduced, isMobile) {
  if (!video || !trigger) return noop;
  if (reduced || navigator.connection?.saveData === true) return noop;
  const onPlay = () => {
    video.classList.add('is-playing');
    onPlaying?.();
  };
  video.addEventListener('playing', onPlay, { once: true });
  const start = () => {
    video.src ||= (isMobile ? video.dataset.srcSm : video.dataset.srcLg) ?? '';
    video.play().catch(() => {});
  };
  const st = ScrollTrigger.create({
    trigger,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: self => (self.isActive ? start() : video.pause())
  });
  return () => {
    video.removeEventListener('playing', onPlay);
    st.kill();
    video.pause();
  };
}

function initHeroIntro(root, bag) {
  document.documentElement.classList.add('ready');
  const layer = root.querySelector('[data-hero-layer]');
  const hstack = root.querySelector('[data-hstack]');
  const [back, front] = root.querySelectorAll('[data-hcard]');
  const cards = [back, front].filter(Boolean);
  const titleLines = [...root.querySelectorAll('.hero-title .line > span')];
  const intro = [...root.querySelectorAll('.hero [data-in]')];
  const tagDots = [...root.querySelectorAll('.ptag')].map(t => t.firstElementChild).filter(Boolean);
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  if (layer) tl.from(layer, { scale: 1.14, duration: 2.4 }, 0);
  if (titleLines.length) tl.from(titleLines, { yPercent: 110, duration: 1.3, stagger: 0.1 }, 0.15);
  if (intro.length) tl.from(intro, { y: 26, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.45);
  if (cards.length) {
    tl.from(cards, {
      x: 140,
      y: 80,
      rotation: '+=22',
      opacity: 0,
      duration: 1.5,
      stagger: 0.12,
      ease: 'power4.out'
    }, 0.55);
  }
  if (tagDots.length) {
    tl.from(tagDots, {
      scale: 0,
      opacity: 0,
      transformOrigin: '50% 100%',
      duration: 0.7,
      stagger: 0.12,
      ease: 'back.out(2.2)'
    }, 1.05);
  }
  if (hstack) gsap.to(hstack, { y: -10, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });

  if (hstack && back && front && matchMedia('(hover: hover)').matches) {
    const enter = () => {
      gsap.to(back, { rotation: 15, x: -26, y: -8, duration: 0.7, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(front, { rotation: -16, x: 18, y: 10, duration: 0.7, ease: 'power3.out', overwrite: 'auto' });
    };
    const leave = () => {
      gsap.to(back, { ...BACK_REST, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(front, { ...FRONT_REST, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
    };
    bag.push(listen(hstack, 'mouseenter', enter));
    bag.push(listen(hstack, 'mouseleave', leave));
    bag.push(() => gsap.killTweensOf([back, front]));
  }
}

function initReveals(root) {
  for (const el of root.querySelectorAll('[data-rise]')) {
    gsap.from(el, {
      y: 34,
      opacity: 0,
      duration: 1.1,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true }
    });
  }
  const stats = root.querySelector('.stats');
  if (stats) {
    const rules = [...stats.querySelectorAll('.stat-rule')];
    if (rules.length) {
      gsap.from(rules, {
        scaleX: 0,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: stats, start: 'top 85%', once: true }
      });
    }
    stats.querySelectorAll('[data-count]').forEach((el, n) => {
      const to = Number(el.dataset.count);
      const dec = Number(el.dataset.decimals ?? 0);
      const pre = el.dataset.prefix ?? '';
      const suf = el.dataset.suffix ?? '';
      const fmt = v => `${pre}${v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })}${suf}`;
      el.textContent = fmt(0);
      const obj = { v: 0 };
      gsap.to(obj, {
        v: to,
        duration: 1.8,
        delay: n * 0.1,
        ease: 'power3.out',
        onUpdate: () => {
          el.textContent = fmt(dec ? obj.v : Math.round(obj.v));
        },
        scrollTrigger: { trigger: stats, start: 'top 85%', once: true }
      });
    });
  }
  const track = root.querySelector('[data-track]');
  const homeCards = [...root.querySelectorAll('[data-home] > article')];
  if (track && homeCards.length) {
    gsap.from(homeCards, {
      x: 90,
      opacity: 0,
      duration: 1.2,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: { trigger: track, start: 'top 85%', once: true }
    });
  }
}

function initDeck(root) {
  const section = root.querySelector('[data-save]');
  const textCol = root.querySelector('[data-deck-text]');
  const mediaCol = root.querySelector('[data-deck-media]');
  const deck = root.querySelector('[data-deck]');
  if (!section || !textCol || !mediaCol || !deck) return;
  const texts = [...textCol.querySelectorAll('.tpanel')];
  const medias = [...mediaCol.querySelectorAll('.mpanel')];
  if (!texts.length || !medias.length) return;
  const shift = () => textCol.offsetWidth + parseFloat(getComputedStyle(deck).columnGap);

  gsap.set([...texts.slice(1), ...medias.slice(1)], { yPercent: 100 });
  const laterImgs = medias.slice(1).map(el => el.querySelector('img')).filter(Boolean);
  if (laterImgs.length) gsap.set(laterImgs, { yPercent: -40 });

  const swap = k => {
    const tl = gsap.timeline({ defaults: { duration: 1, ease: 'power3.inOut' } });
    if (texts[k]) tl.to(texts[k], { yPercent: 0 }, 0);
    if (medias[k]) tl.to(medias[k], { yPercent: 0 }, 0.06);
    const img = medias[k]?.querySelector('img');
    if (img) tl.to(img, { yPercent: 0 }, 0.06);
    return tl;
  };

  gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'center center',
      end: () => `+=${innerHeight * 2.6}`,
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      refreshPriority: 2,
      invalidateOnRefresh: true
    }
  })
    .to({}, { duration: 0.35 })
    .to(mediaCol, { x: () => -shift(), duration: 1.1, ease: 'power3.inOut' }, '>')
    .to(textCol, { x: () => shift(), duration: 1.1, ease: 'power3.inOut' }, '<')
    .add(swap(1), '-=.45')
    .to({}, { duration: 0.5 })
    .add(swap(2))
    .to({}, { duration: 0.35 });
}

function initMobileReveal(root) {
  for (const el of root.querySelectorAll('.tpanel, .mpanel')) {
    gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true }
    });
  }
}

function initBand(root, desk) {
  const band = root.querySelector('[data-band]');
  const clip = root.querySelector('[data-clip]');
  const marquee = root.querySelector('[data-marquee]');
  const marq = root.querySelector('.band-marq');
  if (!band || !clip) return;

  if (marquee) gsap.to(marquee, { xPercent: -50, duration: 36, ease: 'none', repeat: -1 });
  const mediaEls = [...clip.querySelectorAll('img, video')];
  const bandTl = gsap.timeline({
    scrollTrigger: desk
      ? {
        trigger: band,
        start: 'center center',
        end: () => `+=${innerHeight * 0.9}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        refreshPriority: 1,
        invalidateOnRefresh: true
      }
      : {
        trigger: band,
        start: 'top 80%',
        end: 'center 45%',
        scrub: 0.6,
        invalidateOnRefresh: true
      }
  });
  bandTl.fromTo(clip, {
    clipPath: () => {
      const w = clip.offsetWidth;
      const h = clip.offsetHeight;
      const i = Math.min(w * (desk ? 0.36 : 0.62), 460);
      const a = Math.min(i * 0.66, h);
      const o = (w - i) / 2;
      const s = (h - a) / 2;
      return `inset(${s}px ${o}px ${s}px ${o}px round ${a * 0.46}px)`;
    }
  }, {
    clipPath: 'inset(0px 0px 0px 0px round 0px)',
    ease: 'power2.inOut',
    duration: 1
  }, 0);
  if (mediaEls.length) {
    bandTl.fromTo(mediaEls, { scale: 1.35 }, {
      scale: 1,
      ease: 'power2.inOut',
      duration: 1
    }, 0);
  }
  if (marq) bandTl.to(marq, { opacity: 0, ease: 'none', duration: 0.3 }, 0.7);
}

function initChoreography(root, bag) {
  const hero = root.querySelector('.hero');
  if (!hero) return;
  const mm = gsap.matchMedia();
  const layer = root.querySelector('[data-hero-layer]');
  const hstack = root.querySelector('[data-hstack]');
  const fill = root.querySelector('[data-fill]');
  const words = fill ? [...fill.querySelectorAll('.word')] : [];
  const pillsEl = root.querySelector('.pills');
  const how = root.querySelector('[data-how]');
  const howCard = root.querySelector('.how-card');
  const map = root.querySelector('[data-map]');
  const wordmark = root.querySelector('[data-word]');

  mm.add({ desk: DESK_QUERY, mob: MOB_QUERY }, context => {
    const desk = !!context.conditions.desk;
    const heroScrub = () => ({ trigger: hero, start: 'top top', end: 'bottom top', scrub: true });

    if (layer) gsap.to(layer, { yPercent: 12, ease: 'none', scrollTrigger: heroScrub() });
    if (hstack) gsap.to(hstack, { yPercent: -40, ease: 'none', scrollTrigger: heroScrub() });
    if (fill && words.length) {
      gsap.fromTo(words, { opacity: 0.16 }, {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: fill, start: 'top 82%', end: 'bottom 48%', scrub: true }
      });
    }

    if (pillsEl) {
      const pills = [...root.querySelectorAll('[data-pill]')];
      if (pills.length) {
        gsap.fromTo(pills, { scale: 0.36 }, {
          scale: 1,
          ease: 'power2.out',
          stagger: 0.08,
          scrollTrigger: { trigger: pillsEl, start: 'top 95%', end: 'top 58%', scrub: 0.6 }
        });
      }
      const pillImgs = [...root.querySelectorAll('.pill-ph img')];
      if (pillImgs.length) {
        gsap.fromTo(pillImgs, { scale: 1.5 }, {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: pillsEl, start: 'top 95%', end: 'top 50%', scrub: 0.6 }
        });
      }
      const pops = [...root.querySelectorAll('[data-pop]')];
      if (pops.length) {
        gsap.from(pops, {
          scale: 0,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'back.out(2.4)',
          scrollTrigger: { trigger: pillsEl, start: 'top 62%', once: true }
        });
      }
    }

    const amount = desk ? 0.32 : 0.14;
    const floats = how && howCard ? [...how.querySelectorAll('[data-float]')] : [];
    for (const el of floats) {
      const n = Number(el.dataset.float);
      const a = Number(el.dataset.rot);
      if (!desk && el.classList.contains('fcard')) {
        gsap.fromTo(el, { y: 60, rotation: a * 1.6, opacity: 0 }, {
          y: 0,
          rotation: a * 0.25,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 68%', scrub: 0.8 }
        });
        continue;
      }
      gsap.fromTo(el, { y: () => n * innerHeight * amount }, {
        y: () => -n * innerHeight * amount,
        ease: 'none',
        scrollTrigger: {
          trigger: howCard,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true
        }
      });
      gsap.fromTo(el, { rotation: a + (a < 0 ? -12 : 12), scale: 0.86, opacity: 0 }, {
        rotation: a,
        scale: 1,
        opacity: 1,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 62%', scrub: 0.8 }
      });
    }

    if (desk) initDeck(root);
    else initMobileReveal(root);

    if (map) {
      gsap.fromTo(map, { scale: 0.92 }, {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: map, start: 'top bottom', end: 'top 20%', scrub: true }
      });
      const mapImg = root.querySelector('.map-img');
      if (mapImg) {
        gsap.fromTo(mapImg, { scale: 1.2 }, {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: map, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      }
      const chips = [...root.querySelectorAll('.mchip')];
      if (chips.length) {
        gsap.from(chips, {
          scale: 0,
          opacity: 0,
          transformOrigin: '50% 100%',
          duration: 0.6,
          ease: 'back.out(2.4)',
          stagger: { each: 0.05, from: 'random' },
          scrollTrigger: { trigger: map, start: 'top 55%', once: true }
        });
      }
      const thumbs = [...root.querySelectorAll('.mthumb')];
      if (thumbs.length) {
        gsap.from(thumbs, {
          scale: 0.5,
          rotation: i => (i % 2 ? 10 : -10),
          opacity: 0,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.12,
          scrollTrigger: { trigger: map, start: 'top 45%', once: true }
        });
      }
    }

    const grid = root.querySelector('.stories-grid');
    if (desk && grid) {
      grid.querySelectorAll('.stories-col').forEach((col, n) => {
        const r = n === 1 ? 90 : 36;
        gsap.fromTo(col, { y: r }, {
          y: -r,
          ease: 'none',
          scrollTrigger: { trigger: grid, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      });
    }

    for (const quote of root.querySelectorAll('.quote')) {
      gsap.from(quote, {
        y: 40,
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: quote, start: 'top 90%', once: true }
      });
    }

    if (wordmark) {
      const chars = [...wordmark.querySelectorAll('.ch')];
      if (chars.length) {
        gsap.fromTo(chars, { yPercent: 105 }, {
          yPercent: 0,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.045,
          immediateRender: true,
          scrollTrigger: { trigger: wordmark, start: 'top 92%', once: true }
        });
      }
      const footPills = [...root.querySelectorAll('[data-foot-pill]')];
      if (footPills.length) {
        gsap.from(footPills, {
          scaleX: 0,
          opacity: 0,
          transformOrigin: '0% 50%',
          duration: 1.2,
          ease: 'expo.out',
          delay: 0.25,
          scrollTrigger: { trigger: wordmark, start: 'top 92%', once: true }
        });
      }
    }

    initBand(root, desk);
  });
  bag.push(() => mm.revert());
}

function initDrb(root) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const reduced = matchMedia(REDUCED_QUERY).matches;
  const isMobile = matchMedia('(max-width: 820px)').matches;
  const bag = [];

  const ctx = gsap.context(() => {
    initErrorCapture(root, bag);
    const closeMenu = initMenu(root, reduced, bag);
    initAnchors(reduced, closeMenu, bag);
    const heroTags = initHeroTags(root, bag);

    const [back, front] = root.querySelectorAll('[data-hcard]');
    if (back) gsap.set(back, BACK_REST);
    if (front) gsap.set(front, FRONT_REST);

    initCarousel(root, reduced, bag);
    initFaq(root, reduced, bag);

    if (reduced) {
      document.documentElement.classList.add('ready');
    } else {
      initHeroIntro(root, bag);
      initReveals(root);
      initChoreography(root, bag);
    }

    bag.push(onLoad(() => {
      const hero = root.querySelector('.hero');
      const band = root.querySelector('[data-band]');
      bag.push(lazyVideo(root.querySelector('.hero-video'), hero, heroTags?.onVideoPlaying, reduced, isMobile));
      bag.push(lazyVideo(root.querySelector('.band-video'), band, null, reduced, isMobile));
      ScrollTrigger.refresh();
      const target = location.hash && document.getElementById(location.hash.slice(1));
      if (target) scrollToTarget(target, true, reduced);
    }));
  }, root);

  return () => {
    bag.forEach(dispose => dispose());
    ctx.revert();
    ScrollTrigger.getAll().forEach(t => t.kill());
  };
}

export function useDrbMotion(rootRef) {
  let cleanup = noop;
  onMounted(() => {
    const html = document.documentElement;
    html.classList.add('js');
    if (rootRef.value) cleanup = initDrb(rootRef.value);
    else html.classList.add('ready');
  });
  onBeforeUnmount(() => {
    cleanup();
    document.documentElement.classList.remove('js', 'ready');
  });
}
