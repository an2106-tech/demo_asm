<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const showMobile = ref(false)
const router = useRouter()
function go(path){ router.push(path) }
</script>

<template>
  <nav class="navbar navbar-expand-lg site-header">
    <div class="container d-flex align-items-center">
      <a class="navbar-brand me-3 d-flex align-items-center" href="#" @click.prevent="go('/')">
        <div style="line-height:1">
          <div style="font-size:1rem;letter-spacing:.06em;color:var(--blue);">Le Château</div>
          <div style="font-size:.72rem;color:var(--muted);margin-top:2px">Maison Française</div>
        </div>
      </a>
      <div class="ms-auto d-flex align-items-center">
        <ul class="navbar-nav d-flex flex-row gap-3 align-items-center">
          <li class="nav-item"><a class="nav-link" href="#" @click.prevent="go('/')">Trang chủ</a></li>
          <li class="nav-item"><a class="nav-link" href="#" @click.prevent="go('/products')">Thực đơn</a></li>
          <li class="nav-item"><a class="nav-link" href="#" @click.prevent="go('/about')">Về chúng tôi</a></li>
          <li class="nav-item"><a class="nav-link" href="#" @click.prevent="go('/contact')">Liên hệ</a></li>
          <li class="nav-item"><a class="nav-link" href="#" @click.prevent="go('/admin')">Admin</a></li>
          <li class="nav-item ms-3"><button class="btn btn-primary" @click.prevent="go('/contact')">Đặt bàn</button></li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar-brand { 
  cursor: pointer; 
  transition: transform 0.3s ease; 
}
.navbar-brand:hover { 
  transform: scale(1.05); 
  filter: drop-shadow(0 0 8px rgba(245, 213, 71, 0.5));
}
.nav-link { 
  transition: color 0.3s ease, transform 0.3s ease; 
  color: var(--muted) !important;
}
.nav-link:hover { 
  color: var(--blue) !important; 
  transform: translateY(-2px); 
  text-shadow: 0 0 8px rgba(245, 213, 71, 0.4);
}
.btn { 
  transition: all 0.3s ease; 
}
.site-header {
  border-bottom: 1px solid rgba(245, 213, 71, 0.1);
  padding: 1rem 0;
}
</style>
