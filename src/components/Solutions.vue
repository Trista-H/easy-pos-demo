<script setup>
  import { IconWiFi } from './icons'

const solutions = [
  { id: 1, title: '極簡設計，不佔空間', img: 'solution-0001.png', desc: '專為現代精緻店面設計，極致縮減硬體佔用空間，讓櫃檯動線更流暢，展現專業優雅的服務門面。' },
  { id: 2, title: '支援平板，隨時瀏覽', img: 'solution-0002.png', desc: '擺脫櫃檯束縛，透過平板或手機即可隨時掌握各區營收與即時庫存，決策從此不再受限於地點。' },
  { id: 3, title: '專用設備，輕巧安裝', img: 'solution-0003.png', desc: '採隨插即用的硬體配置，無須複雜設定，即便非資訊人員也能在數分鐘內快速架設並開始營運。' },
  { id: 4, title: '手機筆電，便利使用', img: 'solution-0004.png', desc: '跨裝置雲端同步技術，不論身處何地，都能透過手邊設備即時調整品項、價格，與店鋪同步。' },
  { id: 5, title: '精緻設計，管理輕鬆', img: 'solution-0005.png', desc: '圖形化介面直覺操作，大幅降低新進員工的教育訓練成本，讓店務管理變得輕鬆且富有條理。' },
  { id: 6, title: '介面直觀，即時更新', img: 'solution-0006.png', desc: '全自動數據同步技術，確保每筆交易即時回傳雲端，報表與實際庫存永遠一致，對帳零誤差。' },
]

const getImageUrl = (name) => {
  return new URL(`../assets/solutions/${name}`, import.meta.url).href
}
</script>

<template>
  <section class="py-20 bg-slate-100">
    <div class="max-w-7xl mx-auto px-4">

      <div class="flex flex-col items-center mb-16">
        <h2 class="text-3xl font-medium text-slate-700 mb-4">多元應用情境</h2>
        <div class="flex items-center w-full">
          <div class="flex-1 h-[1px] bg-slate-300"></div>
          <div class="w-[5rem] h-[5rem] px-4 text-slate-400">
            <IconWiFi />
          </div>
          <div class="flex-1 h-[1px] bg-slate-300"></div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
        <div v-for="item in solutions" :key="item.id" class="flex flex-col items-center text-center">
          <div class="w-full aspect-[16/10] overflow-hidden rounded-md shadow-lg mb-6">
            <img :src="getImageUrl(item.img)" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="Solution Image" />
          </div>
          
          <h3 class="text-xl font-bold text-slate-800 mb-3">{{ item.title }}</h3>
          <p class="text-slate-500 text-sm leading-relaxed max-w-[310px]">
            {{ item.desc }}
          </p>
        </div>
      </div>

    </div>
  </section>
</template>