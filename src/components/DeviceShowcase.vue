<script setup>
    const getImageUrl = (name) => {
      return new URL( `../assets/${name}` , import.meta.url).href
    }
</script>

<template>
<section class="py-20 bg-brand-cyan text-white relative">
  <div class="max-w-7xl mx-auto px-4">
    
    <div class="flex flex-col md:flex-row items-center gap-12">
      
      <div class="w-full md:w-1/2 flex items-center justify-center md:-my-32 z-20">
  
        <div class="[perspective:1000px] flex items-center justify-center">
          <img 
            :src="getImageUrl('DeviceShowcase.png')" 
            alt="POS Device"
            class="w-[250px] md:w-[350px] h-auto object-contain [rotateX(15deg)] [rotateY(-20deg)] [rotateZ(10deg)] scale-110 transition-transform duration-700 hover:[rotateY(0deg)] hover:scale-105 drop-shadow-[0_10px_10px_rgba(0,0,0,0.2)]"
          />
        </div>
      </div>

      <div class="w-full md:w-1/2 text-center md:text-left py-10">
        <h2 class="text-4xl md:text-5xl font-extrabold lg:leading-[4rem]">
          安裝單一設備<br>適用各種交易方式
        </h2>
        <p class="mt-8 text-lg opacity-90 leading-relaxed max-w-lg mx-auto md:mx-0">
          支援信用卡、手機錢包、QR Code 掃描支付，沒有繁雜的抽成費用，僅收取租賃費用。
        </p>
      </div>

    </div>
  </div>
</section>
</template>