<script setup>
  import { ref } from 'vue'
  // 引入 Swiper Vue 組件
  import { Swiper, SwiperSlide } from "swiper/vue";
  import "swiper/css";
  import "swiper/css/pagination";
  import "swiper/css/navigation";

  // 引入需要的模組
  import { Autoplay, Pagination, Navigation } from "swiper/modules";
  
  // 1. 確保所有用到的 Icon 都有 import
  import { 
    IconSmile, IconLaptop, IconMoneyCheck, 
    IconPayment, IconGear, IconBusiness, IconWiFi 
  } from './icons'

  // 2. 建立完整的映射表
  const iconMap = {
    IconSmile,
    IconLaptop,
    IconMoneyCheck,
    IconPayment,
    IconGear,
    IconBusiness,
    IconWiFi
  }

  // 3. 修正動態組件的抓取邏輯
  const getIconComponent = (name) => iconMap[name]

  // 4. 補回圖片路徑處理函式（這行最重要！）
  const getImageUrl = (name) => {
    return new URL(`../assets/${name}`, import.meta.url).href
  }

  const modules = [Autoplay, Pagination, Navigation];

  const heroSlides = [
    {
      id: 1,
      image: 'hero-0001.jpg',
      icons: ['IconSmile', 'IconLaptop', 'IconMoneyCheck'],
      lines: [
        '簡潔易上手，輕鬆交易更方便',
        '內建指引導航，使用 POS 不迷惑'
      ],
      sourceFirstName: 'Unsplash',
      sourceFirstUrl: 'https://unsplash.com/',
      sourceSecondName: 'SumUp',
      sourceSecondUrl: 'https://www.sumup.com/'
    },
    {
      id: 2,
      image: 'hero-0002.jpg',
      icons: ['IconWiFi', 'IconLaptop', 'IconBusiness'],
      lines: [
        '最新公告：系統升級通知',
        '全系列 POS 機型支援雲端自動備份'
      ],
      sourceFirstName: 'Unsplash',
      sourceFirstUrl: 'https://unsplash.com/',
      sourceSecondName: 'SumUp',
      sourceSecondUrl: 'https://www.sumup.com/'
    }
  ]
</script>

<template>
  <section class="h-[600px] w-full">
    <swiper
      :modules="modules"
      :slides-per-view="1"
      :loop="true"
      :autoplay="{ delay: 9000, disableOnInteraction: false }"
      :pagination="{ clickable: true }"
      navigation
      class="h-full w-full"
    >
      <swiper-slide 
        v-for="slide in heroSlides" 
        :key="slide.id" 
        class="relative flex items-center justify-center"
      >
        <img
          :src="getImageUrl(slide.image)"
          class="absolute inset-0 w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-black/30"></div>

        <div class="relative z-10 flex flex-col items-center justify-center text-center text-white h-full">
          
          <div class="flex items-center gap-4">
            <div v-for="iconName in slide.icons" :key="iconName" class="w-[4rem] h-[4rem] text-white m-3">
              <component :is="getIconComponent(iconName)" />
            </div>
          </div>

          <p v-for="(line, index) in slide.lines" :key="index" class="text-xl mt-2">
            {{ line }}
          </p>

          <p class="text-lg mt-3">
            <span class="text-yellow-200"><strong>本站僅為概念作品，非真實銷售租賃</strong><br />
            <span class="text-yellow-200 opacity-60">圖片來源：<a :href="slide.sourceFirstUrl" target="_blank" class="hover:text-yellow-400">{{ slide.sourceFirstName }}</a> 靈感來源：
            <a :href="slide.sourceSecondUrl" target="_blank" class=" hover:text-yellow-400">
              {{ slide.sourceSecondName }}
            </a></span>
            </span>
          </p>
        </div>
      </swiper-slide>
    </swiper>
  </section>
</template>

<style>
  :root {
    --swiper-theme-color: #3bc2d9;
    --swiper-navigation-size: 30px;
  }
</style>
