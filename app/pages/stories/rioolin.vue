<script setup>
definePageMeta({ layout: "flat" });

import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";

const router = useRouter();

const modules = [Pagination, Navigation];

// refs
const swiperInstance = ref(null);
const storyTimer = ref(null);

// config
const TIMER_DURATION = 3000; // 30s
let timerId = null;
let startTimestamp = 0;
let remaining = TIMER_DURATION;

// play/pause state
const play = ref(true);
const pause = ref(false);

// sample stories
const stories = [
  "https://picsum.photos/id/1005/1080/1920",
  "https://picsum.photos/id/1006/1080/1920",
  "https://picsum.photos/id/1008/1080/1920",
  "https://picsum.photos/id/1011/1080/1920",
  "https://picsum.photos/id/1012/1080/1920",
];

function clearTimer() {
  if (timerId) {
    clearTimeout(timerId);
    timerId = null;
  }
}

function setTransformNoTransition(el, value) {
  if (!el) return;
  el.style.transition = "none";
  el.style.transform = value;
  // force reflow
  // eslint-disable-next-line no-unused-expressions
  el.offsetWidth;
}

function setTransition(el, dur) {
  if (!el) return;
  el.style.transition = `transform ${dur}ms linear`;
}

// START animation for current slide with given duration (ms)
function startAnimation(duration = TIMER_DURATION) {
  if (!storyTimer.value) return;
  clearTimer();

  // Reset to start instantly
  setTransformNoTransition(storyTimer.value, "translateX(-100%)");

  // small tick then apply transition -> 0
  requestAnimationFrame(() => {
    setTransition(storyTimer.value, duration);
    startTimestamp = performance.now();
    remaining = duration;
    storyTimer.value.style.transform = "translateX(0)";
  });

  // schedule single timeout => when finished: next action depends on whether we're last slide
  timerId = setTimeout(() => {
    timerId = null;
    // only act if still playing
    if (!play.value || !swiperInstance.value) return;

    const isLast = swiperInstance.value.isEnd;
    if (isLast) {
      // go back once
      router.back();
      // do NOT auto-restart animation (we navigated away)
    } else {
      // navigate to next slide; slideChange handler will start animation for the new slide
      swiperInstance.value.slideNext();
      // do NOT call startAnimation here — rely on slideChange listener to start for the new active slide
    }
  }, duration);
}

// Called when slide changes (manual or programmatic)
function onSlideChanged() {
  // whenever slide changes, reset timers and start a fresh animation for the new active slide
  clearTimer();

  // If paused, keep progressbar at start position (do not start)
  setTransformNoTransition(storyTimer.value, "translateX(-100%)");
  remaining = TIMER_DURATION;
  startTimestamp = 0;

  if (play.value) {
    // small delay so slide is visually settled
    setTimeout(() => {
      // start for the current slide
      startAnimation(TIMER_DURATION);
    }, 80);
  }
}

// Pause: calculate remaining and freeze inline transform
function pauseAnimation() {
  if (!storyTimer.value) return;
  // compute elapsed
  const elapsed = performance.now() - startTimestamp;
  remaining = Math.max(0, remaining - elapsed);

  // read computed transform (px)
  const computed = getComputedStyle(storyTimer.value);
  const transform = computed.transform || "none";

  // set inline transform to current computed so it appears frozen and remove transition
  if (transform === "none") {
    setTransformNoTransition(storyTimer.value, "translateX(-100%)");
  } else {
    setTransformNoTransition(storyTimer.value, transform);
  }

  clearTimer();
}

// Resume from paused state using remaining
function resumeAnimation() {
  if (!storyTimer.value) return;
  if (remaining <= 0) {
    // safety: restart full
    startAnimation(TIMER_DURATION);
    return;
  }

  // apply transition with remaining ms moving to translateX(0)
  requestAnimationFrame(() => {
    setTransition(storyTimer.value, remaining);
    startTimestamp = performance.now();
    storyTimer.value.style.transform = "translateX(0)";
  });

  clearTimer();
  timerId = setTimeout(() => {
    timerId = null;
    if (!play.value || !swiperInstance.value) return;

    const isLast = swiperInstance.value.isEnd;
    if (isLast) {
      router.back();
    } else {
      swiperInstance.value.slideNext();
    }
  }, remaining);
}

// reset progressbar after user manual navigation (click prev/next)
// behavior required: when paused + manual nav => progressbar reset to start and stay paused
// when playing + manual nav => progressbar reset and start fresh for the new slide
function resetProgressAfterNav() {
  clearTimer();
  setTransformNoTransition(storyTimer.value, "translateX(-100%)");
  remaining = TIMER_DURATION;
  startTimestamp = 0;

  if (play.value) {
    // let slideChange listener handle startAnimation; but sometimes slideChange fires immediately,
    // so we also call onSlideChanged with small delay to ensure consistent restart.
    setTimeout(() => {
      onSlideChanged();
    }, 50);
  }
}

// ---- event handlers exposed to template ----
function onSwiper(swiper) {
  swiperInstance.value = swiper;

  // ensure we have a reliable slideChange listener (remove previous if any)
  swiper.off && swiper.off('slideChange'); // safe attempt
  swiper.on && swiper.on('slideChange', onSlideChanged);
}

function slideNext() {
  if (!swiperInstance.value) return;
  swiperInstance.value.slideNext();
  resetProgressAfterNav();
}
function slidePrev() {
  if (!swiperInstance.value) return;
  swiperInstance.value.slidePrev();
  resetProgressAfterNav();
}

function playToggle() {
  if (!play.value) {
    play.value = true;
    pause.value = false;
    // resume or start fresh for current active slide
    resumeAnimation();
  }
}
function pauseToggle() {
  if (play.value) {
    play.value = false;
    pause.value = true;
    pauseAnimation();
  }
}

onMounted(() => {
  // set initial visual
  setTransformNoTransition(storyTimer.value, "translateX(-100%)");

  // start only if play true
  if (play.value) {
    setTimeout(() => {
      // when component mounts we want to start animation for initial slide
      startAnimation(TIMER_DURATION);
    }, 120);
  }
});

onBeforeUnmount(() => {
  clearTimer();
  if (swiperInstance.value && swiperInstance.value.off) {
    swiperInstance.value.off('slideChange', onSlideChanged);
  }
});
</script>

<template>
  <section
    class="relative w-screen h-screen bg-black flex items-center justify-center overflow-hidden"
  >
    <!-- Header / close -->
    <div class="absolute top-4 left-7 text-white text-2xl font-semibold z-10">PortalSi</div>
    <nuxt-link to="/" class="absolute top-4 right-7 text-white cursor-pointer z-10">
      <Icon class="w-10 h-10 mt-1 cursor-pointer hover:text-zinc-400 transition" name="ion:close-outline" />
    </nuxt-link>

    <!-- Swiper -->
    <div class="w-full flex items-center justify-center">
      <div class="flex items-center justify-center transition-all duration-500 ease-in-out">
        <swiper
          @swiper="onSwiper"
          :modules="modules"
          :slides-per-view="1"
          :centered-slides="true"
          class="relative w-[320px] h-[96vh] bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl"
        >
          <swiper-slide v-for="(story, i) in stories" :key="i">
            <img :src="story" class="object-cover w-full h-full transition-transform duration-500" />
          </swiper-slide>

          <!-- Progressbar (we control it via inline styles) -->
          <div class="absolute z-10 top-0 w-full px-4 pt-4">
            <div class="w-full h-0.5 overflow-hidden relative">
              <div class="w-full h-full bg-white opacity-50"></div>
              <!-- storyTimer ref: inline transform/transition dikontrol lewat JS -->
              <div ref="storyTimer" class="w-full h-full -mt-0.5 bg-white" style="transform: translateX(-100%);"></div>
            </div>

            <!-- header controls -->
            <div class="flex items-center justify-between mt-2">
              <div class="flex items-center space-x-2">
                <img src="https://randomuser.me/api/portraits/men/7.jpg" class="w-8 h-8 rounded-full object-cover" />
                <div class="flex items-center justify-center space-x-3">
                  <h2 class="text-sm font-medium text-white">rioolin</h2>
                  <p class="text-sm text-neutral-500">6 jam</p>
                </div>
              </div>
              <div class="flex justify-center space-x-3">
                <div class="relative w-5">
                  <Icon
                    @click="playToggle"
                    class="absolute text-2xl text-white cursor-pointer"
                    :class="pause ? '' : 'hidden'"
                    name="ion:play"
                  />
                  <Icon
                    @click="pauseToggle"
                    class="absolute text-2xl text-white cursor-pointer"
                    :class="play ? '' : 'hidden'"
                    name="ion:pause"
                  />
                </div>
                <Icon class="text-2xl text-white cursor-pointer" name="ion:more" />
              </div>
            </div>
          </div>

          <!-- bottom input -->
          <div class="absolute z-10 bottom-0 w-full px-4 pb-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center px-5 py-3 border rounded-full">
                <input type="text" placeholder="Balas Kepada rioolin" class="flex-1 bg-transparent outline-none text-sm text-white placeholder-neutral-500" />
              </div>
              <div class="flex items-center space-x-3 text-2xl text-white cursor-pointer">
                <Icon name="ion:heart-outline" />
                <Icon name="ion:paper-plane" />
              </div>
            </div>
          </div>
        </swiper>
      </div>
    </div>

    <!-- nav -->
    <div @click="slidePrev" class="absolute z-10 w-8 h-8 flex items-center justify-center rounded-full left-[30%]">
      <Icon name="ion:chevron-back-circle" class="w-8 h-8 bg-neutral-800 cursor-pointer transition hover:bg-white" />
    </div>
    <div @click="slideNext" class="absolute z-10 w-8 h-8 flex items-center justify-center rounded-full right-[30%]">
      <Icon name="ion:chevron-forward-circle" class="w-8 h-8 bg-neutral-800 cursor-pointer transition hover:bg-white" />
    </div>
  </section>
</template>
