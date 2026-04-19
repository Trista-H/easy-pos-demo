<script setup>
import { ref } from 'vue'
const getImageUrl = (name) => {
  return new URL(`../assets/${name}`, import.meta.url).href
}
const formData = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const handleSubmit = () => {
  // 這裡之後可以加入傳送表單的邏輯
  console.log('表單已傳送:', formData.value)
  alert('謝謝您的留言，我們將盡快與您聯繫！')
  // 清空表單
  formData.value = { name: '', email: '', subject: '', message: '' }
}
</script>

<template>
  <section class="w-full bg-white flex justify-center"> <div class="flex flex-col md:flex-row w-full max-w-[1920px] h-[800px] overflow-hidden">
      
      <div 
        class="w-full hidden md:block md:w-1/2 bg-cover bg-no-repeat bg-right relative h-full"
        :style="{ backgroundImage: `url(${getImageUrl('contact-bg.png')})` }"
      >
      </div>
      <div class="w-full md:w-1/2 bg-brand-cyan text-white p-10 md:p-20 flex flex-col justify-center items-center md:items-start h-full overflow-y-auto">
        
        <div class="w-full max-w-md"> 
            
            <div class="text-center md:text-left mb-10">
            <h2 class="text-4xl font-extrabold mb-4">聯絡我們</h2>
            <p class="text-lg opacity-90 leading-relaxed">
                想進一步瞭解或需要任何協助，歡迎您隨時送出訊息，我們將儘速為您服務。
            </p>
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-4">
            
            <div>
                <input 
                type="text" 
                id="contact-name" 
                v-model="formData.name"
                placeholder="姓名"
                required
                class="w-full px-6 py-4 rounded-xl border-none text-slate-800 placeholder:text-slate-400 focus:ring-4 focus:ring-white/20"
                />
            </div>

            <div>
                <label for="contact-email" class="sr-only">E-Mail</label>
                <input 
                type="email" 
                id="contact-email" 
                v-model="formData.email"
                placeholder="E-Mail"
                required
                class="w-full px-6 py-4 rounded-xl border-none text-slate-800 placeholder:text-slate-400 focus:ring-4 focus:ring-white/20"
                />
            </div>

            <div>
                <label for="contact-subject" class="sr-only">主題</label>
                <input 
                type="text" 
                id="contact-subject" 
                v-model="formData.subject"
                placeholder="主題"
                required
                class="w-full px-6 py-4 rounded-xl border-none text-slate-800 placeholder:text-slate-400 focus:ring-4 focus:ring-white/20"
                />
            </div>

            <div>
                <label for="contact-message" class="sr-only">訊息</label>
                <textarea 
                id="contact-message" 
                v-model="formData.message"
                placeholder="訊息"
                rows="4" 
                class="w-full px-6 py-4 rounded-xl border-none text-slate-800 placeholder:text-slate-400 focus:ring-4 focus:ring-white/20 resize-none"
                ></textarea>
            </div>

            <div class="pt-2">
                <button type="submit" class="w-full py-4 bg-slate-600 text-white font-bold rounded-xl hover:bg-slate-700 transition-colors duration-300 shadow-lg">
                送出
                </button>
            </div>

            </form>
            
        </div>
        </div>
    </div>
  </section>
</template>