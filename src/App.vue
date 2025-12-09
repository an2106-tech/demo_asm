<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
</script>

<template>
  <div class="app-wrapper">
    <Header />
    <main class="container py-4" style="animation: slideInUp 0.6s ease-out;">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<style>
/* global small tweaks for layout */
body { 
  background: var(--bg); 
  color: var(--text); 
}
.container { 
  max-width: 1100px; 
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Dark theme scrollbar */
::-webkit-scrollbar {
  width: 10px;
}
::-webkit-scrollbar-track {
  background: #1a1a1a;
}
::-webkit-scrollbar-thumb {
  background: #f5d547;
  border-radius: 5px;
}
::-webkit-scrollbar-thumb:hover {
  background: #d4af37;
}
</style>
