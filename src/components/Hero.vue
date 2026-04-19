<template>
  <section class="bg-slate-100 relative overflow-hidden">
    <div class="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-50"></div>

    <div class="max-w-7xl mx-auto px-4 py-16 sm:py-24 flex flex-col md:flex-row items-center">
      
      <div class="md:w-1/2 z-10 text-center md:text-left">
        <h1 class="text-4xl leading-[3rem] lg:text-6xl font-black text-slate-900 lg:leading-[4rem]">
          新一代 <span class="text-cyan-500">巧易 POS</span><br />
          助力零售效率升級
        </h1>
        <p class="mt-6 text-lg text-slate-600 max-w-lg mx-auto md:mx-0">
          專為零售設計，結合雲端管理與易操作報表<br>讓店鋪營運更聰明、更簡單
        </p>
        
        <div class="mt-10 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
          <button class="px-8 py-4 bg-brand-cyan text-white font-bold rounded-xl hover:bg-sky-600 hover:shadow-xl transition-all duration-300">
            免費試用 14 天
          </button>
          <button class="px-8 py-4 border-2 border-slate-200 text-slate-700 font-bold rounded-xl bg-white hover:bg-sky-600 hover:md:text-white transition-all">
            觀看產品展示
          </button>
        </div>
      </div>

      <div class="md:w-1/2 mt-16 md:mt-0 relative flex justify-center">
        <div class="relative w-full max-w-md">
          <div class="absolute inset-0 bg-blue-200 rounded-3xl rotate-3 scale-105 opacity-20"></div>
          <img 
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800" 
            alt="POS System"
            class="relative rounded-3xl shadow-2xl border-8 border-white object-cover"
          />
        </div>
      </div>

    </div>
  </section>
</template>