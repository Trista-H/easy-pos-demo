<script setup>

import { IconWiFiHouse, IconWarehouse, IconReport } from './icons'
// 建立對照表
const iconMap = {
  IconWiFiHouse,
  IconWarehouse,
  IconReport
}
// 這裡定義產品特色的資料，以後妳想改文案或 Icon，改這裡就好
const features = [
  {
    title: '離線收銀系統',
    desc: '即使店內網路斷線，依然能正常結帳，復網後自動同步資料。',
    icon: 'IconWiFiHouse'
  },
  {
    title: '智慧庫存管理',
    desc: '商品售出自動扣庫存，並在低水位時主動發出補貨提醒。',
    icon: 'IconWarehouse'
  },
  {
    title: '多維度報表',
    desc: '從手機就能即時查看營業額、暢銷排行與員工績效。',
    icon: 'IconReport'
  }
]
</script>

<template>
  <section class="py-20">
    <div class="max-w-7xl mx-auto px-4">
      
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-slate-900">為什麼選擇我們的 POS？</h2>
        <p class="mt-4 text-slate-600">專為輕鬆操作規劃設計，省下學習成本與投入心力<br>解決您事業管理的所有痛點</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div 
          v-for="(item, index) in features" 
          :key="index"
          class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100"
        >
        <div 
        class="w-24 h-24 rounded-lg flex items-center justify-center text-2xl m-auto mb-6 text-pos-primary" 
        >
         <component :is="iconMap[item.icon]" class="w-20 h-20 m-auto text-slate-600 opacity-80" />
        </div>
          
          <h3 class="text-xl font-bold text-slate-900 mb-3 mt-3">{{ item.title }}</h3>
          <p class="text-slate-600 leading-relaxed">
            {{ item.desc }}
          </p>
        </div>
      </div>

    </div>
  </section>
</template>