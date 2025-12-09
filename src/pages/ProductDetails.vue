<template>
  <div class="row g-4 product-details">
    <div class="col-md-6">
      <div class="bg-white p-4 rounded shadow-sm text-center" style="background:transparent; animation: fadeInImage 0.8s ease-out;">
        <img :src="image" style="max-width:100%;height:340px;object-fit:cover;border-radius:10px" />
      </div>
    </div>
    <div class="col-md-6">
      <h2 style="animation: fadeInText 0.6s ease-out;">{{ title }}</h2>
      <p class="muted-small" style="animation: fadeInText 0.7s ease-out;">{{ description }}</p>
      <h4 style="color:var(--blue); animation: fadeInText 0.8s ease-out;">{{ price }} €</h4>
      <p class="text-muted" style="animation: fadeInText 0.9s ease-out;">Gợi ý: phục vụ kèm rượu vang phù hợp. Thành phần: {{ item.ingredients || 'Tươi và tinh tế' }}.</p>
      <div class="d-flex gap-2 mt-3">
        <button class="btn btn-primary" @click.prevent="$router.push('/contact')" style="animation: fadeInText 1s ease-out;">Đặt bàn / Gọi món</button>
        <button class="btn btn-ghost" @click.prevent="$router.back()" style="animation: fadeInText 1.1s ease-out;">Quay lại</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import productsData from '../data/products'
const route = useRoute()
const id = parseInt(route.params.id) || 1

// find product by id in central dataset
const item = computed(()=> productsData.find(p => p.id === id) || productsData[0])
const image = computed(()=> item.value.image || '/logo.svg')
const title = computed(()=> item.value.title)
const description = computed(()=> item.value.description)
const price = computed(()=> item.value.price)
</script>

<style scoped>
.product-details { 
  animation: fadeInDetails 0.7s ease-out; 
}
.product-details h2 {
  color: var(--blue);
  text-shadow: 0 0 15px rgba(245, 213, 71, 0.3);
}
.product-details .bg-white {
  background: var(--surface) !important;
  border: 1px solid rgba(245, 213, 71, 0.2);
  box-shadow: 0 8px 24px rgba(245, 213, 71, 0.1);
}
.product-details .btn-primary {
  color: #ffffff;
}
.product-details .muted-small {
  color: #ffffff;
}
@keyframes fadeInImage {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes fadeInText {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fadeInDetails {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
