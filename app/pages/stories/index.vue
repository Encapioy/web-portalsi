<script setup>
definePageMeta({
  layout: "flat",
});

import { useRouter } from "vue-router";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";

const modules = [Pagination, Navigation];
const router = useRouter();

const swiperInstance = ref(null);
const currentAccountIndex = ref(0);
const currentStoryIndex = ref(0);
const isPlaying = ref(true);
const progress = ref(0);
let timer = null;

// Data akun dan story (masing-masing 5 slide)
const accounts = [
  {
    username: "rioolin",
    profile: "https://randomuser.me/api/portraits/men/7.jpg",
    stories: [
      "https://picsum.photos/id/1005/1080/1920",
      "https://picsum.photos/id/1006/1080/1920",
      "https://picsum.photos/id/1008/1080/1920",
      "https://picsum.photos/id/1010/1080/1920",
      "https://picsum.photos/id/1013/1080/1920",
    ],
  },
  {
    username: "fadhil",
    profile: "https://randomuser.me/api/portraits/men/8.jpg",
    stories: [
      "https://picsum.photos/id/1020/1080/1920",
      "https://picsum.photos/id/1022/1080/1920",
      "https://picsum.photos/id/1024/1080/1920",
      "https://picsum.photos/id/1025/1080/1920",
      "https://picsum.photos/id/1027/1080/1920",
    ],
  },
  {
    username: "arif",
    profile: "https://randomuser.me/api/portraits/men/9.jpg",
    stories: [
      "https://picsum.photos/id/1030/1080/1920",
      "https://picsum.photos/id/1032/1080/1920",
      "https://picsum.photos/id/1034/1080/1920",
      "https://picsum.photos/id/1035/1080/1920",
      "https://picsum.photos/id/1037/1080/1920",
    ],
  },
];

const activeStories = computed(() => accounts[currentAccountIndex.value].stories);

const onSwiper = (swiper) => {
  swiperInstance.value = swiper;
};

// fungsi untuk mulai progress
function startProgress() {
  clearInterval(timer);
  progress.value = 0;
  if (!isPlaying.value) return;
  timer = setInterval(() => {
    if (!isPlaying.value) return;
    progress.value += 1 / 30; // total 30 detik
    if (progress.value >= 1) {
      progress.value = 0;
      nextStory();
    }
  }, 100);
}

function pause() {
  isPlaying.value = false;
}

function play() {
  isPlaying.value = true;
  startProgress();
}

function nextStory() {
  const currentStories = accounts[currentAccountIndex.value].stories;
  if (currentStoryIndex.value < currentStories.length - 1) {
    currentStoryIndex.value++;
    swiperInstance.value.slideNext();
    startProgress();
  } else {
    // ke akun berikutnya
    if (currentAccountIndex.value < accounts.length - 1) {
      currentAccountIndex.value++;
      currentStoryIndex.value = 0;
      swiperInstance.value.slideTo(0);
      startProgress();
    } else {
      // terakhir → balik ke halaman sebelumnya
      router.back();
    }
  }
}

function prevStory() {
  if (currentStoryIndex.value > 0) {
    currentStoryIndex.value--;
    swiperInstance.value.slidePrev();
    startProgress();
  } else if (currentAccountIndex.value > 0) {
    currentAccountIndex.value--;
    const lastStory =
      accounts[currentAccountIndex.value].stories.length - 1;
    currentStoryIndex.value = lastStory;
    swiperInstance.value.slideTo(lastStory);
    startProgress();
  }
}

const slideNext = () => nextStory();
const slidePrev = () => prevStory();

onMounted(() => {
  startProgress();
});

onBeforeUnmount(() => {
  clearInterval(timer);
});
</script>

<template>
  <section
    class="relative w-screen h-screen bg-black flex items-center justify-center overflow-hidden"
  >
    <!-- Header -->
    <div class="absolute top-4 left-7 text-white text-2xl font-semibold z-10">
      PortalSi
    </div>

    <nuxt-link
      to="/"
      class="absolute top-4 right-7 text-white cursor-pointer z-10"
    >
      <Icon
        class="w-10 h-10 mt-1 cursor-pointer hover:text-zinc-400 transition"
        name="ion:close-outline"
      />
    </nuxt-link>

    <!-- Swiper -->
    <swiper
      @swiper="onSwiper"
      :modules="modules"
      :slides-per-view="3"
      :centered-slides="true"
      :space-between="50"
      class="w-full flex items-center justify-center"
    >
      <swiper-slide
        v-for="(story, i) in activeStories"
        :key="i"
        class="flex items-center justify-center transition-all duration-500 ease-in-out"
      >
        <div
          class="relative w-[320px] h-[96vh] bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 ease-in-out"
        >
          <img
            :src="story"
            class="object-cover w-full h-full transition-transform duration-500"
          />

          <!-- Header story -->
          <div class="absolute top-0 w-full px-4 pt-4">
            <!-- progress bar -->
            <div class="w-full h-0.5 bg-white/40 overflow-hidden rounded">
              <div
                class="h-0.5 bg-white transition-[width] duration-100 ease-linear"
                :style="{ width: progress * 100 + '%' }"
              ></div>
            </div>

            <div class="flex items-center justify-between mt-2">
              <div class="flex items-center space-x-2">
                <img
                  :src="accounts[currentAccountIndex].profile"
                  class="w-8 h-8 rounded-full object-cover"
                />
                <div class="flex items-center justify-center space-x-3">
                  <h2 class="text-sm font-medium text-white">
                    {{ accounts[currentAccountIndex].username }}
                  </h2>
                  <p class="text-sm text-neutral-500">6 jam</p>
                </div>
              </div>

              <div class="flex justify-center space-x-3">
                <div class="relative w-5">
                  <Icon
                    @click="play"
                    class="absolute text-2xl text-white cursor-pointer"
                    :class="isPlaying ? 'hidden' : ''"
                    name="ion:play"
                  />
                  <Icon
                    @click="pause"
                    class="absolute text-2xl text-white cursor-pointer"
                    :class="isPlaying ? '' : 'hidden'"
                    name="ion:pause"
                  />
                </div>
                <Icon
                  class="text-2xl text-white cursor-pointer"
                  name="ion:more"
                />
              </div>
            </div>
          </div>

          <!-- Input bawah -->
          <div class="absolute bottom-0 w-full px-4 pb-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center px-5 py-3 border rounded-full">
                <input
                  type="text"
                  placeholder="Balas Kepada {{ accounts[currentAccountIndex].username }}"
                  class="flex-1 bg-transparent outline-none text-sm text-white"
                />
              </div>
              <div
                class="flex items-center space-x-3 text-2xl text-white cursor-pointer"
              >
                <Icon name="ion:heart-outline" />
                <Icon name="ion:paper-plane" />
              </div>
            </div>
          </div>
        </div>
      </swiper-slide>
    </swiper>

    <!-- Tombol custom -->
    <div
      @click="slidePrev"
      class="absolute z-10 w-8 h-8 flex items-center justify-center rounded-full left-[30%]"
    >
      <Icon
        name="ion:chevron-back-circle"
        class="w-8 h-8 bg-neutral-800 cursor-pointer transition hover:bg-white"
      />
    </div>
    <div
      @click="slideNext"
      class="absolute z-10 w-8 h-8 flex items-center justify-center rounded-full right-[35%]"
    >
      <Icon
        name="ion:chevron-forward-circle"
        class="w-8 h-8 bg-neutral-800 cursor-pointer transition hover:bg-white"
      />
    </div>
  </section>
</template>

<style scoped>
.swiper-slide {
  transform: scale(0.75);
  opacity: 0.6;
  transition: all 0.4s ease;
}
.swiper-slide-active {
  transform: scale(1);
  opacity: 1;
}
.swiper-slide-prev,
.swiper-slide-next {
  transform: scale(0.7);
  opacity: 0.4;
}
</style>
