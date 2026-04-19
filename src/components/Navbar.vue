<script setup>
import { ref } from 'vue'
import { onMounted, onUnmounted } from 'vue'

// 控制手機版選單開關
const isMenuOpen = ref(false)

// 點擊連結後收合選單
const handleLinkClick = () => {
  isMenuOpen.value = false
}

const handleResize = () => {
  // 如果視窗寬度大於 768px (md)，就強制關閉手機選單
  if (window.innerWidth >= 768) {
    isMenuOpen.value = false
  }
}
onMounted(() => {
  window.addEventListener('resize', handleResize)
})
onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <nav class="w-full h-[3.4rem] border-b bg-brand-cyan backdrop-blur-md sticky top-0 z-[100]">
    
    <div class="max-w-7xl mx-auto h-full px-4 flex items-center justify-between">
      
      <div class="text-2xl font-bold text-white tracking-tighter">
        Easy POS <span class="text-xl">概念網</span>
      </div>

      <div class="hidden md:flex items-center space-x-8 text-md font-medium text-white">
        <a href="#solutions" class="hover:text-slate-600 transition">多元情境</a>
        <a href="#FeaturesTab" class="hover:text-slate-600 transition">示範案例</a>
        <a href="#pricing" class="hover:text-slate-600 transition">方案價格</a>
        <a href="#contact" class="bg-slate-600 text-white px-4 py-1 rounded-full hover:bg-slate-700 transition shadow-lg">立即諮詢</a>
      </div>

      <button 
        @click="isMenuOpen = !isMenuOpen" 
        class="md:hidden text-white focus:outline-none p-2 z-[120] relative"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path v-if="!isMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

    </div>

    <div 
      :class="[
        'fixed inset-y-0 right-0 w-[250px] bg-brand-cyan shadow-2xl z-[110] transform transition-all duration-300 ease-in-out md:hidden',
        isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'
      ]"
      :style="{ display: isMenuOpen ? 'block' : 'none' }"
    >
      <div class="flex flex-col pt-24 px-8 space-y-6 text-white font-medium text-left bg-brand-cyan h-screen">
        <a href="#solutions" @click="handleLinkClick" class="text-lg border-b border-white/10 pb-2">多元情境</a>
        <a href="#FeaturesTab" @click="handleLinkClick" class="text-lg border-b border-white/10 pb-2">示範案例</a>
        <a href="#pricing" @click="handleLinkClick" class="text-lg border-b border-white/10 pb-2">方案價格</a>
        <a href="#contact" @click="handleLinkClick" class="bg-white text-brand-cyan px-4 py-3 rounded-xl text-center font-bold">立即諮詢</a>
      </div>
    </div>

    <div 
      v-if="isMenuOpen" 
      @click="isMenuOpen = false"
      class="fixed inset-0 bg-black/50 z-[105] md:hidden"
    ></div>

  </nav>
</template>

<style scoped>
/* 確保錨點滾動平滑 */
:global(html) {
  scroll-behavior: smooth;
}
</style>