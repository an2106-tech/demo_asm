<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h3>Đơn hàng</h3>
      <div class="muted-small">Quản lý đơn và trạng thái</div>
    </div>

    <div class="card p-3">
      <table class="table table-hover mb-0">
        <thead><tr><th>Đơn</th><th>Khách</th><th>Trạng thái</th><th class="text-end">Tổng</th></tr></thead>
        <tbody>
          <tr v-for="i in 8" :key="i">
            <td>#00{{ 300+i }}</td>
            <td>Khách {{ i }}</td>
            <td><span class="badge bg-warning text-dark">Đang xử lý</span></td>
            <td class="text-end">€ {{ (i*22).toFixed(2) }}</td>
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
