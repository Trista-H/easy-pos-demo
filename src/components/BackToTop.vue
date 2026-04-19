<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isVisible = ref(false)

const checkScroll = () => {
  isVisible.value = window.scrollY > 500
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

import { IconTop } from './icons'

onMounted(() => window.addEventListener('scroll', checkScroll))
onUnmounted(() => window.removeEventListener('scroll', checkScroll))
</script>

<template>
  <Transition
    enter-active-class="transition duration-500 ease-out"
    enter-from-class="translate-y-10 opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition duration-300 ease-in"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-10 opacity-0"
  >
    <button 
      v-show="isVisible"
      @click="scrollToTop"
      class="fixed bottom-8 right-8 z-50 group"
    >
      <div class="w-10 h-10 rounded-full bg-white text-gray-700 shadow-[0_5px_5px_rgba(0,0,0,0.2)]  flex items-center justify-center transition-all duration-300 hover:bg-brand-cyan hover:scale-110 active:scale-95">
        <IconTop />
      </div>
    </button>
  </Transition>
</template>