<script setup>
const plans = [
  {
    name: '基礎方案',
    price: '0',
    description: '適合個人工作室或初期試用',
    note: '( 本報價僅供網站概念展示，不做實際使用 )',
    features: ['基本數據追蹤', '3 個專案上限', '社群支援', '雲端資料備份'],
    isPopular: false,
    buttonText: '免費開始'
  },
  {
    name: '專業方案',
    price: '19',
    description: '最受歡迎的選擇，適合中小型企業',
    note: '( 本報價僅供網站概念展示，不做實際使用 )',
    features: ['無限數據追蹤', '無限專案上限', '優先技術支援', '自定義標誌', '數據導出功能'],
    isPopular: true,
    buttonText: '立即訂閱'
  },
  {
    name: '企業方案',
    price: '49',
    description: '針對大型機構提供的進階功能',
    note: '( 本報價僅供網站概念展示，不做實際使用 )',
    features: ['所有專業版功能', '專屬客戶經理', '多用戶權限管理', 'API 串接服務', 'SLA 服務保證'],
    isPopular: false,
    buttonText: '聯繫我們'
  }
]
</script>

<template>
  <section class="py-24 bg-slate-100">
    <div class="max-w-7xl mx-auto px-4">
      
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-slate-800 mb-4">選擇最適合您的計畫</h2>
        <p class="text-slate-500 text-lg">透明定價，隨時根據需求彈性調整</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
        <div 
          v-for="plan in plans" 
          :key="plan.name"
          class="relative p-8 transition-all duration-300 bg-white flex flex-col h-full"
          :class="[
            plan.isPopular 
              ? 'scale-105 z-10 bg-white py-12' 
              : 'hover:bg-slate-50/50'
          ]"
        >
          <div 
            v-if="plan.isPopular" 
            class="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-cyan text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide shadow-md"
          >
            最受歡迎
          </div>

          <div class="mb-8 text-center">
            <h3 class="text-xl font-bold text-slate-800 mb-2">{{ plan.name }}</h3>
            <p class="text-slate-500 text-sm h-5">{{ plan.description }}</p>
            <p class="text-slate-500 text-sm h-5">{{ plan.note }}</p>
            <div class="mt-6 flex items-baseline justify-center">
              <span class="text-6xl font-bold text-slate-600 tracking-tight mr-5">${{ plan.price }}</span>
              <span class="ml-1 text-slate-500">/ 月</span>
            </div>
          </div>

          <ul class="space-y-4 mb-10 flex-grow">
            <li v-for="feature in plan.features" :key="feature" class="flex items-start">
              <svg class="flex-shrink-0 h-5 w-5 text-brand-cyan" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
              </svg>
              <span class="ml-3 text-slate-600 text-sm">{{ feature }}</span>
            </li>
          </ul>

          <button 
            class="w-full py-4 px-6 rounded-2xl font-bold transition-all duration-300"
            :class="[
              plan.isPopular 
                ? 'bg-brand-cyan text-white hover:bg-opacity-90 shadow-lg shadow-brand-cyan/20' 
                : 'bg-white border-2 border-slate-200 text-slate-700 hover:border-brand-cyan hover:text-brand-cyan'
            ]"
          >
            {{ plan.buttonText }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>