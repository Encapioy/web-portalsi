<script setup>
const router = useRouter();

const goBack = () => {
  router.back();
};

import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const modules = [Pagination, Navigation];

const postSwiper = ref(null);

const onPostSwiper = (swiper) => {
  postSwiper.value = swiper;
};

// Fungsi navigasi custom
const postNext = () => postSwiper.value?.slideNext();
const postPrev = () => postSwiper.value?.slidePrev();

const products = [
  {
    id: 1,
    name: "Earthen Bottle",
    href: "#",
    price: "$48",
    imageSrc:
      "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-01.jpg",
    imageAlt:
      "Tall slender porcelain bottle with natural clay textured body and cork stopper.",
  },
  {
    id: 2,
    name: "Nomad Tumbler",
    href: "#",
    price: "$35",
    imageSrc:
      "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-02.jpg",
    imageAlt:
      "Olive drab green insulated bottle with flared screw lid and flat top.",
  },
  {
    id: 3,
    name: "Focus Paper Refill",
    href: "#",
    price: "$89",
    imageSrc:
      "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-03.jpg",
    imageAlt:
      "Person using a pen to cross a task off a productivity paper card.",
  },
  {
    id: 4,
    name: "Machined Mechanical Pencil",
    href: "#",
    price: "$35",
    imageSrc:
      "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-04.jpg",
    imageAlt:
      "Hand holding black machined steel mechanical pencil with brass tip and top.",
  },
  {
    id: 5,
    name: "Focus Card Tray",
    href: "#",
    price: "$64",
    imageSrc:
      "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-05.jpg",
    imageAlt: "Paper card sitting upright in walnut card holder on desk.",
  },
  {
    id: 6,
    name: "Focus Multi-Pack",
    href: "#",
    price: "$39",
    imageSrc:
      "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-06.jpg",
    imageAlt:
      "Stack of 3 small drab green cardboard paper card refill boxes with white text.",
  },
  {
    id: 7,
    name: "Brass Scissors",
    href: "#",
    price: "$50",
    imageSrc:
      "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-07.jpg",
    imageAlt:
      "Brass scissors with geometric design, black steel finger holes, and included upright brass stand.",
  },
  {
    id: 8,
    name: "Focus Carry Pouch",
    href: "#",
    price: "$32",
    imageSrc:
      "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-08.jpg",
    imageAlt:
      "Textured gray felt pouch for paper cards with snap button flap and elastic pen holder loop.",
  },
];

const isLiked = ref(false);

const toggleLike = () => {
  isLiked.value = !isLiked.value;
};

const isSaved = ref(false);

const toggleSave = () => {
  isSaved.value = !isSaved.value;
};

const isCommentLiked = ref(false);

const toggleCommentLike = () => {
  isCommentLiked.value = !isCommentLiked.value;
};
</script>

<template>
  <section class="relative z-[60]">
    <div
      class="absolute top-0 right-0 w-screen h-screen bg-[rgba(0,0,0,0.5)]"
    ></div>
    <Icon
      class="absolute top-3 right-5 w-8 h-8 z-10 cursor-pointer text-white"
      name="ion:close-outline"
      @click="goBack"
    ></Icon>
    <div
      class="absolute w-[75vw] h-[90vh] top-[5vh] left-1/2 -translate-x-1/2 bg-neutral-200 grid grid-cols-2"
    >
      <div class="relative w-full h-full bg-red-400">
        <Swiper @swiper="onPostSwiper" :modules="modules" pagination>
          <SwiperSlide v-for="product in products">
            <img
              :src="product.imageSrc"
              :alt="product.imageAlt"
              class="h-[90vh] bg-gray-200 object-cover group-hover:opacity-75"
            />
          </SwiperSlide>
        </Swiper>
        <!-- Tombol custom -->
        <div
          @click="postPrev"
          class="absolute z-10 w-8 h-8 flex items-center justify-center rounded-full top-1/2 left-0"
        >
          <Icon
            name="ion:chevron-back-circle"
            class="w-8 h-8 bg-neutral-800 cursor-pointer transition"
          />
        </div>
        <div
          @click="postNext"
          class="absolute z-10 w-8 h-8 flex items-center justify-center rounded-full top-1/2 right-0"
        >
          <Icon
            name="ion:chevron-forward-circle"
            class="w-8 h-8 bg-neutral-800 cursor-pointer transition"
          />
        </div>
      </div>
      <div class="flex-1 flex flex-col">
        <!-- Header chat -->
        <div class="flex items-center justify-between border-b px-5 py-4">
          <div class="flex items-center space-x-3">
            <img
              src="https://randomuser.me/api/portraits/men/7.jpg"
              class="w-8 h-8 rounded-full object-cover"
            />
            <div>
              <h2 class="text-[13px] font-medium">
                Lintas Komunitas Muslim Indonesia-Tiongkok
              </h2>
            </div>
          </div>
          <!-- <div class="flex items-center space-x-4">
            <Icon class="text-lg" name="ion:ellipsis-horizontal" />
          </div> -->
        </div>

        <!-- Chat content -->
        <div class="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          <div>
            <div class="flex space-x-3">
              <img
                src="https://randomuser.me/api/portraits/men/7.jpg"
                class="w-8 h-8 rounded-full object-cover"
              />
              <div>
                <h2 class="text-[13px]">
                  <span class="font-medium"
                    >Lintas Komunitas Muslim Indonesia-Tiongkok</span
                  >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </h2>
                <div class="flex space-x-2">
                  <h2 class="text-neutral-500 text-[13px] mt-1">10 hari</h2>
                  <h2
                    class="text-neutral-500 text-[13px] font-medium cursor-pointer mt-1"
                  >
                    Lihat terjemah
                  </h2>
                </div>
              </div>
            </div>
          </div>
          <div class="flex justify-between">
            <div class="flex space-x-3">
              <img
                src="https://randomuser.me/api/portraits/men/7.jpg"
                class="w-8 h-8 rounded-full object-cover"
              />
              <div class="w-4/5">
                <h2 class="text-[13px]">
                  <span class="font-medium"
                    >Lintas Komunitas Muslim Indonesia-Tiongkok</span
                  >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </h2>
                <div class="flex space-x-2">
                  <h2 class="text-neutral-500 text-[13px] mt-1">10 hari</h2>
                  <h2
                    class="text-neutral-500 text-[13px] font-medium cursor-pointer mt-1"
                  >
                    123 suka
                  </h2>
                  <h2
                    class="text-neutral-500 text-[13px] font-medium cursor-pointer mt-1"
                  >
                    Balas
                  </h2>
                  <!-- <h2
                    class="text-neutral-500 text-[13px] font-medium cursor-pointer mt-1"
                  >
                    Lihat Terjemah
                  </h2> -->
                </div>
              </div>
            </div>
            <div class="flex items-center space-x-4">
              <Icon
                :class="[
                  'text-sm active:scale-75 active:text-ps-text-muted cursor-pointer',
                  isCommentLiked ? 'text-red-500' : 'hover:bg-zinc-700 text-black',
                ]"
                :name="isCommentLiked ? 'ion:heart' : 'ion:heart-outline'"
                @click="toggleCommentLike"
              />
            </div>
          </div>
        </div>

        <!-- Input chat -->
        <div class="">
          <div class="p-5 space-y-5">
            <div class="flex justify-between">
              <div class="flex space-x-3">
                <Icon
                  :class="[
                    'text-[25px] font-semibold active:scale-75 active:text-ps-text-muted cursor-pointer',
                    isLiked ? 'text-red-500' : 'hover:bg-zinc-700 text-black',
                  ]"
                  :name="isLiked ? 'ion:heart' : 'ion:heart-outline'"
                  @click="toggleLike"
                />
                <Icon
                  class="text-[25px] font-semibold active:text-ps-text-muted cursor-pointer"
                  name="ion:chatbubble-outline"
                />
                <!-- <Icon
                  class="text-[25px] font-semibold"
                  name="ion:paper-plane-outline"
                /> -->
              </div>
              <Icon
                :class="[
                  'text-[25px] font-semibold active:scale-75 active:text-ps-text-muted cursor-pointer',
                  isSaved
                    ? 'text-ps-accent-green'
                    : 'hover:bg-zinc-700 text-black',
                ]"
                :name="isSaved ? 'ion:bookmark' : 'ion:bookmark-outline'"
                @click="toggleSave"
              />
            </div>
            <div>
              <h2 class="text-[13px] font-semibold">44.651 suka</h2>
              <h2 class="text-xs text-neutral-500">6 hari yang lalu</h2>
            </div>
          </div>
          <div
            class="flex items-center px-5 py-3 mx-4 mb-4 border rounded-full space-x-3"
          >
            <Icon class="text-2xl active:text-ps-text-muted cursor-pointer" name="ion:happy-outline" />
            <input
            type="text"
            placeholder="Kirim pesan..."
            class="flex-1 bg-transparent outline-none text-sm"
            />
            <p class="text-sm text-ps-text-muted cursor-pointer">Kirim</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
