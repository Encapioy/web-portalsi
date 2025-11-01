<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const modules = [Pagination, Navigation];

const storySwiper = ref(null);
const postSwiper = ref(null);

const onStorySwiper = (swiper) => {
  storySwiper.value = swiper;
};

const onPostSwiper = (swiper) => {
  postSwiper.value = swiper;
};

// Fungsi navigasi custom
const storyNext = () => storySwiper.value?.slideNext();
const storyPrev = () => storySwiper.value?.slidePrev();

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

// Data story
const stories = [
  { name: "you", icon: "material-symbols-light:person-rounded", add: true },
  { name: "zkahant", icon: "material-symbols-light:person-rounded" },
  { name: "alex", icon: "material-symbols-light:person-rounded" },
  { name: "mila", icon: "material-symbols-light:person-rounded" },
  { name: "sarah", icon: "material-symbols-light:person-rounded" },
  { name: "jhon", icon: "material-symbols-light:person-rounded" },
  { name: "lisa", icon: "material-symbols-light:person-rounded" },
  { name: "david", icon: "material-symbols-light:person-rounded" },
  { name: "nina", icon: "material-symbols-light:person-rounded" },
  { name: "amir", icon: "material-symbols-light:person-rounded" },
  { name: "iorioo", icon: "material-symbols-light:person-rounded" },
];

// Data Footer
const footer = [
  { name: "Tentang", url: "#", add: true },
  { name: "Bantuan", url: "#", add: true },
  { name: "Pers", url: "#", add: true },
  { name: "API", url: "#", add: true },
  { name: "Pekerjaan", url: "#", add: true },
  { name: "Privasi", url: "#", add: true },
  { name: "Ketentuan", url: "#", add: true },
  { name: "Lokasi", url: "#", add: true },
  { name: "Bahasa", url: "#", add: true },
  { name: "Verifikasi Khawarizmi", url: "#" },
];

const recentButton = ref(true);
const recentMassage = ref(false);
const minimizeMassage = ref(false);

const openRecent = () => {
  recentButton.value = false;
  recentMassage.value = true;
};

const closeRecent = () => {
  recentButton.value = true;
  recentMassage.value = false;
  minimizeMassage.value = false;
};

const openChat = () => {
  recentButton.value = false;
  recentMassage.value = false;
  minimizeMassage.value = true;
};

const closeChat = () => {
  recentButton.value = false;
  recentMassage.value = true;
  minimizeMassage.value = false;
};

const isLiked = ref(false);

const toggleLike = () => {
  isLiked.value = !isLiked.value;
};

const isSaved = ref(false);

const toggleSave = () => {
  isSaved.value = !isSaved.value;
};

const alreadyFollow = ref(false);

const Follow = () => {
  alreadyFollow.value = true;
};
</script>

<template>
  <section class="absolute top-0 right-0 w-[calc(100%-250px)]">
    <section class="p-5 flex">
      <!-- RECENT MASSAGE -->
      <section
        class="fixed bottom-5 right-10 bg-ps-bg-dark hover:bg-ps-bg-secondary p-2 rounded-full text-white cursor-pointer"
        :class="recentButton ? '' : 'hidden'"
        @click="openRecent()"
      >
        <div class="flex justify-between items-center w-52 py-2 px-3">
          <div class="flex items-center">
            <Icon class="text-lg mr-1.5" name="ion:paper-plane-outline" />
            <h1 class="font-semibold">Pesan</h1>
          </div>
          <div class="flex -space-x-2">
            <img
              class="w-6 h-6 rounded-full z-30"
              src="https://i.pravatar.cc/100?img=1"
              alt="profile 1"
            />
            <img
              class="w-6 h-6 rounded-full z-20"
              src="https://i.pravatar.cc/100?img=2"
              alt="profile 2"
            />
            <img
              class="w-6 h-6 rounded-full z-10"
              src="https://i.pravatar.cc/100?img=3"
              alt="profile 3"
            />
          </div>
        </div>
      </section>
      <!-- ONCLICK RECENT MASSAGE -->
      <section
        class="fixed bottom-5 right-10 h-[30rem] w-96 bg-white border z-10 rounded-lg flex flex-col"
        :class="recentMassage ? '' : 'hidden'"
      >
        <!-- <div
          class="absolute bottom-7 right-7 rounded-full h-12 w-12 bg-stone-800 border shadow-[0px_0px_30px_rgba(0,0,0,0.3)] flex items-center justify-center cursor-pointer hover:bg-neutral-500"
        >
          <Icon class="w-6 h-6" name="ion:create-outline" />
        </div> -->
        <div class="px-3 py-3 border-b flex items-center justify-between">
          <div class="flex items-center cursor-pointer">
            <h1 class="text-xl font-semibold mr-1">Pesan</h1>
          </div>
          <div class="space-x-4">
            <nuxt-link to="/direct">
              <Icon
                class="w-7 h-7 mt-1 rotate-45 cursor-pointer active:text-zinc-400"
                name="ion:chevron-expand-outline"
              />
            </nuxt-link>
            <Icon
              class="w-7 h-7 mt-1 cursor-pointer active:text-zinc-400"
              name="ion:close-outline"
              @click="closeRecent()"
            />
          </div>
        </div>
        <div class="flex-1 overflow-y-auto px-1">
          <div
            class="flex items-center justify-between mb-1 px-4 cursor-pointer hover:bg-[rgba(0,0,0,0.1)] rounded-md"
            @click="openChat()"
            v-for="user in stories"
            :key="user.name"
          >
            <div class="flex items-center justify-center my-1">
              <div class="flex items-center p-1">
                <a class="block w-12 h-12 p-1 rounded-full">
                  <Icon
                    class="h-full w-full rounded-full object-cover"
                    :name="user.icon"
                  />
                </a>
              </div>
              <div class="w-64 px-1 flex flex-col justify-center">
                <h1 class="font-semibold mr-2">{{ user.name }}</h1>
                <h2 class="w-full text-sm text-ps-text-muted truncate">
                  Pesan terakhir...
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>
      <!-- MINIMIZE MASSAGE -->
      <section
        class="fixed bottom-5 right-10 h-[30rem] w-96 bg-white z-10 rounded-lg border flex flex-col"
        :class="minimizeMassage ? '' : 'hidden'"
      >
        <div class="px-3 py-3 border-b flex items-center justify-between">
          <div class="flex items-center cursor-pointer">
            <Icon
              class="w-7 h-7 cursor-pointer active:text-zinc-400"
              name="ion:chevron-back"
              @click="closeChat()"
            />
            <div class="flex items-center space-x-3">
              <img
                src="https://randomuser.me/api/portraits/men/7.jpg"
                class="w-8 h-8 rounded-full object-cover"
              />
              <div class="w-40">
                <h2 class="text-base font-medium truncate">
                  Lintas Komunitas Muslim Indonesia-Tiongkok
                </h2>
              </div>
            </div>
          </div>
          <div class="space-x-4">
            <Icon
              class="w-7 h-7 mt-1 rotate-45 cursor-pointer active:text-zinc-400"
              name="ion:chevron-expand-outline"
            />
            <Icon
              class="w-7 h-7 mt-1 cursor-pointer active:text-zinc-400"
              name="ion:close-outline"
              @click="closeRecent()"
            />
          </div>
        </div>
        <div class="flex-1 overflow-y-auto px-5 py-4 space-y-3 mb-3">
          <div class="text-center text-neutral-500 text-xs mt-2">
            10 Sep 2025 20.38
          </div>

          <div class="flex justify-end">
            <div
              class="bg-ps-accent-yellow text-white px-4 py-2 rounded-2xl max-w-[60%]"
            >
              halo kak
            </div>
          </div>

          <div class="flex justify-start">
            <div
              class="bg-ps-accent-green text-white px-4 py-2 rounded-2xl max-w-[60%]"
            >
              naon eta
            </div>
          </div>

          <div class="flex justify-end">
            <div
              class="bg-ps-accent-yellow text-white px-4 py-2 rounded-2xl max-w-[60%]"
            >
              Perkenalkan saya fidiansyah, kami seorang pelajar dari fahim
              quran. Kami ada rencana kunjungan ke China untuk penelitian
              teknologi, tapi belum ada yang bisa Mandarin.
            </div>
          </div>
        </div>
        <div
          class="flex items-center px-5 py-3 mx-4 mb-4 border rounded-full space-x-3"
        >
          <Icon class="text-2xl" name="ion:happy-outline" />
          <input
            type="text"
            placeholder="Kirim pesan..."
            class="flex-1 bg-transparent outline-none text-sm"
          />
          <div class="flex items-center space-x-3 text-xl">
            <Icon name="ion:image-outline" />
            <Icon name="ion:heart-outline" />
          </div>
        </div>
      </section>

      <!-- HOMEPAGE -->
      <section class="w-3/5">
        <!-- STORY -->
        <section class="relative w-full">
          <Swiper
            @swiper="onStorySwiper"
            :modules="modules"
            :slides-per-view="5"
            :slides-per-group="5"
            :space-between="24"
          >
            <SwiperSlide v-for="(story, index) in stories" :key="index">
              <div class="flex flex-col items-center space-y-1 p-1">
                <div
                  class="relative bg-gradient-to-tr from-ps-accent-yellow to-ps-accent-green p-1 rounded-full"
                >
                  <nuxt-link
                    to="/stories"
                    class="block w-[74px] h-[74px] p-1 rounded-full bg-white transform transition hover:-rotate-6"
                  >
                    <Icon
                      class="h-full w-full rounded-full object-cover"
                      :name="story.icon"
                    />
                  </nuxt-link>

                  <!-- Tombol + hanya muncul kalau add === true -->
                  <button
                    v-if="story.add"
                    class="absolute bottom-0 right-0 bg-green-700 h-8 w-8 rounded-full text-white text-2xl font-semibold border-4 border-white flex justify-center items-center font-mono hover:bg-green-900"
                  >
                    +
                  </button>
                </div>
                <a>{{ story.name }}</a>
              </div>
            </SwiperSlide>
          </Swiper>
          <!-- Tombol custom -->
          <div
            @click="storyPrev"
            class="absolute z-10 w-8 h-8 flex items-center justify-center rounded-full top-7 left-0"
          >
            <Icon
              name="ion:chevron-back-circle"
              class="w-8 h-8 bg-neutral-800 cursor-pointer transition"
            />
          </div>
          <div
            @click="storyNext"
            class="absolute z-10 w-8 h-8 flex items-center justify-center rounded-full top-7 right-0"
          >
            <Icon
              name="ion:chevron-forward-circle"
              class="w-8 h-8 bg-neutral-800 cursor-pointer transition"
            />
          </div>
        </section>

        <!-- POST -->
        <section>
          <div>
            <div
              class="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8"
            >
              <div>
                <div class="relative mb-5 bg-white rounded-3xl">
                  <div class="flex items-center justify-between mb-3 p-3">
                    <div class="flex items-center justify-center">
                      <div class="flex items-center space-y-1 p-1">
                        <div
                          class="relative bg-gradient-to-tr from-ps-accent-yellow to-ps-accent-green p-1 rounded-full"
                        >
                          <nuxt-link
                            to="/stories/rioolin"
                            class="block w-12 h-12 p-1 rounded-full bg-white transform transition hover:-rotate-6"
                          >
                            <Icon
                              class="h-full w-full rounded-full object-cover"
                              name="material-symbols-light:person-rounded"
                            />
                          </nuxt-link>
                        </div>
                      </div>
                      <div class="w-32 px-1 flex flex-col justify-center">
                        <h1 class="font-semibold mr-2">433</h1>
                        <h2 class="text-sm text-px-text-muted">9 jam</h2>
                      </div>
                    </div>
                    <div>
                      <button
                        @click="Follow()"
                        class="py-2 px-2 bg-ps-accent-yellow active:text-zinc-400 active:scale-95 duration-300 text-white rounded-3xl w-32"
                        :class="alreadyFollow ? 'hidden' : ''"
                      >
                        Ikuti
                      </button>
                    </div>
                  </div>
                  <Swiper @swiper="onPostSwiper" :modules="modules" pagination>
                    <SwiperSlide v-for="product in products">
                      <img
                        :src="product.imageSrc"
                        :alt="product.imageAlt"
                        class="h-screen aspect-square w-full bg-gray-200 object-cover group-hover:opacity-75 xl:aspect-7/8"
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
                  <div class="mt-4 p-3">
                    <div class="flex justify-between items-center">
                      <div class="flex items-center">
                        <div
                          class="flex items-center justify-center mr-5 cursor-pointer"
                        >
                          <Icon
                            :class="[
                              'w-6 h-6 m-1 transition active:scale-75 active:text-ps-text-muted rounded-full',
                              isLiked
                                ? 'text-red-500'
                                : 'hover:bg-zinc-700 text-black',
                            ]"
                            :name="isLiked ? 'ion:heart' : 'ion:heart-outline'"
                            @click="toggleLike"
                          />
                          43
                        </div>
                        <nuxt-link to="/p">
                          <div
                            class="flex items-center justify-center mr-5 cursor-pointer"
                          >
                            <Icon
                              class="w-6 h-6 m-1 hover:bg-zinc-700 active:scale-75 transition"
                              name="ion:chatbubble-outline"
                            />
                            12
                          </div>
                        </nuxt-link>
                        <!-- <div
                          class="flex items-center justify-center mr-5 cursor-pointer"
                        >
                          <Icon
                            class="w-6 h-6 m-1 hover:bg-zinc-700"
                            name="ion:repeat-outline"
                          />
                          4
                        </div> -->
                        <!-- <div
                          class="flex items-center justify-center mr-5 cursor-pointer"
                        >
                          <Icon
                            class="w-6 h-6 m-1 hover:bg-zinc-700 active:scale-75 transition"
                            name="ion:paper-plane-outline"
                          />
                          14
                        </div> -->
                      </div>
                      <div
                        class="flex items-center justify-center mr-5 cursor-pointer"
                      >
                        <Icon
                          :class="[
                            'w-6 h-6 m-1 transition active:scale-75 active:text-ps-text-muted rounded-full',
                            isSaved
                              ? 'text-ps-accent-green'
                              : 'hover:bg-zinc-700 text-black',
                          ]"
                          :name="
                            isSaved ? 'ion:bookmark' : 'ion:bookmark-outline'
                          "
                          @click="toggleSave"
                        />
                      </div>
                    </div>
                    <div class="mt-6">
                      <div class="flex space-x-2 mb-2">
                        <img
                          class="w-6 h-6 rounded-full object-cover"
                          src="https://randomuser.me/api/portraits/men/7.jpg"
                          alt=""
                        />
                        <p class="">
                          disukai oleh
                          <span class="font-semibold"
                            >damprid dan 5 lainnya</span
                          >
                        </p>
                      </div>
                      <p class="truncate">
                        <span class="font-semibold">433</span> Lorem ipsum dolor
                        sit amet consectetur adipisicing elit. Tenetur saepe
                        laudantium veritatis maiores voluptas quo neque beatae
                        quis voluptatum est vitae ipsum consectetur ab harum
                        aspernatur, doloribus, cumque unde corrupti.
                      </p>
                      <span class="text-zinc-700 cursor-pointer"
                        >selengkapnya</span
                      >
                      <div class="flex items-center text-sm mt-2">
                        <p class="text-zinc-700">4 hari yang lalu</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>

      <section class="w-2/5 py-4 pr-2 pl-5">
        <!-- PROFILE -->
        <div class="flex items-center justify-between">
          <div class="flex items-center justify-center">
            <div class="flex items-center space-y-1 p-1">
              <a class="block w-12 h-12 p-1 rounded-full bg-white">
                <Icon
                  class="h-full w-full rounded-full object-cover"
                  name="material-symbols-light:person-rounded"
                />
              </a>
            </div>
            <div class="w-32 px-1 flex flex-col justify-center">
              <h1 class="font-semibold -mb-0.5 mr-2">fidiansyaah._</h1>
              <h2 class="text-sm -mt-0.5 text-zinc-700">pidii</h2>
            </div>
          </div>
          <div><a class="text-blue-400">Alihkan</a></div>
        </div>

        <!-- RECOMMENDATION -->
        <div>
          <div class="flex items-center justify-between my-5 text-sm">
            <p class="text-zinc-700">Disarankan untuk Anda</p>
            <a class="font-semibold">Lihat Semua</a>
          </div>
          <div
            class="flex items-center justify-between mb-1"
            v-for="user in stories.slice(0, 5)"
            :key="name"
          >
            <div class="flex items-center justify-center">
              <div class="flex items-center space-y-1 p-1">
                <a class="block w-12 h-12 p-1 rounded-full bg-white">
                  <Icon
                    class="h-full w-full rounded-full object-cover"
                    :name="user.icon"
                  />
                </a>
              </div>
              <div class="w-64 px-1 flex flex-col justify-center">
                <h1 class="font-semibold -mb-0.5 mr-2">{{ user.name }}</h1>
                <h2 class="w-full text-sm -mt-0.5 text-zinc-700 truncate">
                  Diikuti oleh Awdasdwaadwas + 27 lainnya
                </h2>
              </div>
            </div>
            <div><a class="text-blue-400">Ikuti</a></div>
          </div>
        </div>

        <!-- FOOTER  -->
        <div class="mt-7 text-zinc-700">
          <div class="flex flex-wrap">
            <div
              class="flex items-center text-sm"
              v-for="footer in footer"
              :key="name"
            >
              <a :href="footer.url">{{ footer.name }}</a>
              <Icon
                v-if="footer.add"
                name="ion:ellipse"
                class="w-0.5 h-0.5 mt-0.5 mx-[5px] text-zinc-700"
              />
            </div>
          </div>
          <p class="text-sm mt-4">&copy; 2025 PORTALSI FROM ALKHAWARIZMI</p>
        </div>
      </section>
    </section>
  </section>
</template>
