<script setup>
  import Navbar from './components/Navbar.vue'
  import HeroSwiper from './components/HeroSwiper.vue'
  import Hero from './components/Hero.vue'
  import Features from './components/Features.vue'
  import Solutions from './components/Solutions.vue'
  import DeviceShowcase from './components/DeviceShowcase.vue'
  import FeaturesTab from './components/FeaturesTab.vue'
  import Pricing from './components/Pricing.vue'
  import Contact from './components/Contact.vue'
  import Footer from './components/Footer.vue'
  import BackToTop from './components/BackToTop.vue'
</script>

<template>
  <Navbar />
  <HeroSwiper />
  <Hero />
  <Features />
  <Solutions id="solutions" />
  <DeviceShowcase />
  <FeaturesTab id="FeaturesTab" />
  <Pricing id="pricing" />
  <Contact id="contact" />
  <Footer />
  <BackToTop />
</template>