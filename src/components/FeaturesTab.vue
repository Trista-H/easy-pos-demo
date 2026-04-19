<script setup>
  import { IconWiFi } from './icons'

  import { ref } from 'vue'

  const getImageUrl = (name) => {
  // 1. 先在 console 印出 name，看看它傳進來了沒
  console.log("正在嘗試讀取圖片名稱:", name);
  
  if (!name) return '';

  // 2. 這裡的路徑必須「一字不差」地對應到妳存放 sample001.png 的資料夾
  // 注意：../ 代表從 components 跳出來到 src，再進到 assets/sample/
  return new URL(`../assets/sample/${name}`, import.meta.url).href


}
const activeTab = ref(0)
const tabs = [{ 
id: 1, title: '咖啡廳', desc1: '打造職人氛圍，從流暢的點餐開始', 
desc2: `Easy POS 提供直覺的側邊客製化選單，無論是更換燕麥奶、調整冰塊甜度，還是手沖豆種選擇，都能在三秒內完成標記。
系統內建的庫存警示功能，能即時監控鮮奶與單品豆庫存，避免忙碌時缺料的尷尬。
更棒的是，它能與出單機完美聯動，讓吧台咖啡師即時收到最準確的客製指令，確保每一杯咖啡都能承載職人的堅持，提升翻桌率的同時，更保留了慢活的服務溫度。`,
img: 'sample0001.png' },
{ id: 2, title: '手搖飲料', desc1: '巔峰時刻的應援力量，快準穩的點餐體驗', 
desc2: `專為飲料業設計的快速點餐介面，將最熱銷的商品設為快捷鍵，並支援 QR Code 線上預約點餐，大幅降低櫃檯排隊壓力。
系統能精確計算每一桶茶湯的效期，並在標籤機上自動印製清晰的客製飲品貼紙。
透過數據分析，妳能一眼看出哪款新品最受歡迎，從而優化原料進貨策略。
無論訂單量多大，POS 系統都是妳維持高品質產出的最佳後盾。`, 
img: 'sample0002.png' },
{ id: 3, title: '美髮沙龍', desc1: '不僅是收銀，更是您的專屬美髮特助', 
desc2: `Easy POS 能為每位顧客建立詳細的數位染燙記錄，包含使用的色號、歷史藥水濃度及過敏史，讓設計師能精準掌握顧客喜好。
系統支援多人分帳功能，自動計算不同層級設計師的抽成獎金，減少繁雜的人事作業。
此外，內建的簡訊提醒功能可自動發送預約通知，大幅降低顧客爽約率。
讓您能專注於藝術創作，繁瑣的行政庶務就交給智慧系統處理。`, 
img: 'sample0003.png' },
{ id: 4, title: '電子商品', desc1: '複雜零件不再難管，精準庫存一目了然', 
desc2: `面對規格繁多、型號複雜的 3C 零組件，Easy POS 系統的標籤管理與序號追蹤至關重要。
支援條碼掃描快速入庫，並能即時查詢不同分店的庫存餘額，方便跨店調撥。
針對高單價商品，系統具備嚴謹的權限管理與折扣限制，確保每一筆銷售利潤。
維修件管理功能則能追蹤零件維修進度，並在維修完成時自動通知客戶。
讓複雜的庫存變簡單，讓數據成為您擴張店鋪規模的最強動力。`, 
img: 'sample0004.png' },
  { id: 5, title: '寵物店', desc1: '毛孩的貼心管家，商品與服務的一站式管理', 
desc2: `Easy POS 能同時處理零食、飼料的庫存管理，以及美容洗澡的排程調度。
您可以輕鬆設定定期購買提醒，當毛孩的飼料快吃完時自動通知主人，創造回購機會。
美容紀錄功能則能註記毛孩的個性、皮膚狀況或特殊需求，讓美容師在服務前做好萬全準備。
透過整合的會員積分制度，增加顧客忠誠度，讓每個進店的毛家庭都能感受到您的專業與用心。`, 
img: 'sample0005.png' }
]
</script>

<template>
  <section class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4">
      
      <div class="flex flex-col items-center mb-16">
        <h2 class="text-3xl font-medium text-slate-700 mb-4">示範案例</h2>
        <div class="flex items-center w-full">
          <div class="flex-1 h-[1px] bg-slate-300"></div>
          <div class="w-[5rem] h-[5rem] px-4 text-slate-400">
            <IconWiFi />
          </div>
          <div class="flex-1 h-[1px] bg-slate-300"></div>
        </div>
      </div>

      <div class="flex flex-col md:flex-row gap-x-16 items-start">
        
        <div class="w-full md:w-1/4 flex flex-row md:flex-row mb-8 md:mb-0 border-b md:border-b-0 pb-2 md:pb-0">
          
          <div class="flex flex-row md:flex-col flex-1 overflow-x-auto no-scrollbar">
            <button 
              v-for="(tab, index) in tabs" 
              :key="tab.id"
              @click="activeTab = index"
              class="group flex-shrink-0 min-w-[120px] md:min-w-0 py-4 md:py-6 px-4 md:px-0 md:pr-10 text-center md:text-left transition-all"
            >
              <span 
                class="text-base md:text-xl font-medium transition-colors duration-300"
                :class="activeTab === index ? 'text-brand-cyan scale-105' : 'text-slate-700'"
              >
                {{ tab.title }}
              </span>

              <div 
                class="block md:hidden h-1 mt-2 rounded-full transition-all duration-300"
                :class="activeTab === index ? 'bg-brand-cyan w-full' : 'bg-transparent w-0'"
              ></div>
            </button>
          </div>

          <div class="hidden md:block relative w-[2px] bg-gray-100 self-stretch">
            <div 
              class="absolute top-0 -left-[1px] w-[4px] bg-brand-cyan rounded-full transition-transform duration-500 ease-in-out"
              :style="{ 
                height: '76px', 
                transform: `translateY(${activeTab * 76}px)` 
              }"
            ></div>
          </div>
        </div>

        <div class="w-full md:w-3/4 p-10 bg-white">
          <div class="flex flex-col md:flex-row gap-x-12">
            <div class="flex-1 space-y-8">
              <h3 class="text-4xl font-bold text-slate-700">
                {{ tabs[activeTab].title }}
              </h3>
              <p class="text-lg text-slate-700 leading-relaxed font-bold">
                {{ tabs[activeTab].desc1 }}
              </p>
              <p class="text-lg text-slate-600 leading-[2rem] font-normal whitespace-pre-wrap">
                {{ tabs[activeTab].desc2 }}
              </p>
            </div>
            
            <div class="w-full md:w-2/5 aspect-[3/4] overflow-hidden rounded-xl shadow-lg mt-10 md:mt-0">
<img 
  v-if="tabs[activeTab] && tabs[activeTab].img"
  :src="getImageUrl(tabs[activeTab].img)"
  class="w-full h-full object-cover"
  :alt="tabs[activeTab].title"
/>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
/* 隱藏水平捲動條，讓畫面更乾淨 */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

</style>