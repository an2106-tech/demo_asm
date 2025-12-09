<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h3>Khách hàng</h3>
      <button class="btn btn-sm btn-primary">Mời khách</button>
    </div>

    <div class="card p-3">
      <table class="table align-middle mb-0">
        <thead>
          <tr><th></th><th>Tên</th><th>Email</th><th>Đơn</th><th class="text-end">Tổng chi</th></tr>
        </thead>
        <tbody>
          <tr v-for="i in 8" :key="i">
            <td><img :src="`https://i.pravatar.cc/40?img=${i+2}`" style="width:40px;height:40px;border-radius:50%;object-fit:cover" /></td>
            <td>Khách {{ i }}</td>
            <td>kh{{ i }}@example.com</td>
            <td>{{ Math.floor(Math.random()*12) }}</td>
            <td class="text-end">€ {{ (Math.floor(Math.random()*500)+20).toFixed(2) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.card { 
  background: var(--surface); 
  border:1px solid rgba(245, 213, 71, 0.2);
  box-shadow: 0 4px 12px rgba(245, 213, 71, 0.1);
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
