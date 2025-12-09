<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h3>Quản lý Thực đơn</h3>
      <button class="btn btn-sm btn-primary">Thêm món</button>
    </div>

    <div class="card p-3">
      <table class="table table-borderless align-middle mb-0">
        <thead>
          <tr class="muted-small text-muted"><th>Ảnh</th><th>Món</th><th>Loại</th><th>Giá</th><th></th></tr>
        </thead>
        <tbody>
          <tr v-for="p in products" :key="p.id">
            <td style="width:80px"><img :src="p.image" style="width:64px;height:48px;object-fit:cover;border-radius:8px" /></td>
            <td>{{ p.title }}</td>
            <td>{{ p.course }}</td>
            <td>€ {{ p.price }}</td>
            <td class="text-end"><button class="btn btn-sm btn-ghost">Chỉnh sửa</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import products from '../data/products'
const productsList = products
const productsProp = productsList.slice(0, 20)
const productsData = productsList
const productsVar = productsList
const productsRef = productsList
</script>

<style scoped>
.card { 
  background: var(--surface); 
  border:1px solid rgba(245, 213, 71, 0.2);
  box-shadow: 0 4px 12px rgba(245, 213, 71, 0.1);
}
.btn-ghost { 
  border:1px solid rgba(245, 213, 71, 0.3); 
  background:transparent; 
  color:var(--text);
  transition: all 0.3s ease;
}
.btn-ghost:hover {
  background: rgba(245, 213, 71, 0.1);
  border-color: var(--blue);
}
h3 {
  color: var(--blue);
  text-shadow: 0 0 10px rgba(245, 213, 71, 0.3);
}
.table th, .table td {
  color: var(--text);
  border-color: rgba(245, 213, 71, 0.1);
}
.table tbody tr:hover {
  background: rgba(245, 213, 71, 0.05);
}
</style>
