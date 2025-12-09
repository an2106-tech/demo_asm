<script setup>
defineProps({ product: Object })
</script>

<template>
  <div class="card product-card h-100">
    <div class="image-wrap">
      <img :src="product.image || '/logo.svg'" alt="product" class="img-fluid" />
    </div>
    <div class="card-body d-flex flex-column">
      <h5 class="card-title">{{ product.title || 'Plat' }}</h5>
      <p class="card-text text-truncate">{{ product.description || 'Mô tả món ăn' }}</p>
      <div class="mt-auto d-flex justify-content-between align-items-center">
        <div class="price-tag">{{ product.price ? (product.price + ' €') : '—' }}</div>
        <router-link :to="{ name: 'ProductDetails', params: { id: product.id } }" class="btn btn-sm btn-primary">Chi tiết</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card { 
  border: 1px solid #2a2a2a; 
  transition: all 300ms ease; 
  animation: fadeInCard 0.5s ease-out; 
  background: var(--surface);
}
.image-wrap { 
  height:220px; 
  overflow:hidden; 
  display:flex; 
  align-items:center; 
  justify-content:center; 
  background: #1a1a1a; 
  border-radius: 12px 12px 0 0;
  border-bottom: 1px solid #2a2a2a;
}
.image-wrap img { 
  width:100%; 
  height:100%; 
  object-fit:cover; 
  filter:contrast(1.05) brightness(0.9); 
  transition: transform 300ms ease;
}
.card:hover .image-wrap img { 
  transform: scale(1.05);
  filter:contrast(1.1) brightness(1);
}
.card:hover { 
  transform: translateY(-8px); 
  box-shadow: 0 12px 24px rgba(245, 213, 71, 0.25);
  border-color: rgba(245, 213, 71, 0.4);
}
.card-title {
  color: var(--blue);
}
.price-tag {
  font-size: 1.1rem;
  text-shadow: 0 0 8px rgba(245, 213, 71, 0.3);
}

@keyframes fadeInCard {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
