<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Thực đơn</h2>
      <div>
        <input v-model="q" class="form-control form-control-sm" placeholder="Tìm món..." style="animation: fadeInSearch 0.6s ease-out;" />
      </div>
    </div>

    <div class="row g-4">
      <div class="col-sm-6 col-md-4 col-lg-3" v-for="p in filtered" :key="p.id">
        <ProductCard :product="p" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import productsData from '../data/products'

const q = ref('')
const products = ref(productsData)

const filtered = computed(()=> products.value.filter(p => p.title.toLowerCase().includes(q.value.toLowerCase())))
</script>

<style scoped>
h2 {
  color: var(--blue);
  text-shadow: 0 0 15px rgba(245, 213, 71, 0.3);
}

@keyframes fadeInSearch {
  from { opacity: 0; transform: translateX(20px); }
  to { opacity: 1; transform: translateX(0); }
}
</style>
