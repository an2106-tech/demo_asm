<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h3>Trang quản trị — Le Château</h3>
        <div class="small muted-small">Tổng quan hệ thống</div>
      </div>
      <div class="small muted-small">Cập nhật gần nhất</div>
    </div>

    <div class="row g-4">
      <div class="col-md-3">
        <div class="card p-3 text-center">
          <div class="h6 muted-small">Số món</div>
          <div class="h3">10</div>
          <div class="small muted-small">Món đang phục vụ</div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card p-3 text-center">
          <div class="h6 muted-small">Đơn hàng</div>
          <div class="h3">1,254</div>
          <div class="small muted-small">Trong ngày</div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card p-3 text-center">
          <div class="h6 muted-small">Doanh thu</div>
          <div class="h3">€42,380</div>
          <div class="small muted-small">Trung bình / đơn €33.78</div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card p-3 text-center">
          <div class="h6 muted-small">Khách hoạt động</div>
          <div class="h3">3,412</div>
          <div class="small muted-small">Tuần này</div>
        </div>
      </div>
    </div>

    <div class="row mt-4 g-3">
      <div class="col-lg-6">
        <div class="card p-3">
          <h5>Đơn hàng gần đây</h5>
          <table class="table mb-0 table-dark">
            <thead><tr><th>Đơn</th><th>Khách</th><th>Tổng</th><th>Trạng thái</th></tr></thead>
            <tbody>
              <tr v-for="i in 6" :key="i">
                <td>#00{{ 200+i }}</td>
                <td>Khách {{ i }}</td>
                <td>€ {{ (i*18).toFixed(2) }}</td>
                <td><span class="badge bg-warning text-dark">Đang xử lý</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="col-lg-6">
        <div class="card p-3">
          <h5>Khách hàng tiêu biểu</h5>
          <div class="d-flex gap-3 flex-wrap align-items-center mt-3">
            <div v-for="i in 6" :key="i" class="d-flex align-items-center" style="min-width:140px">
              <img :src="`https://i.pravatar.cc/48?img=${i+5}`" style="width:48px;height:48px;border-radius:50%;object-fit:cover;margin-right:.75rem" />
              <div>
                <div class="fw-600">Khách {{ i }}</div>
                <div class="small muted-small">€{{ (i*230).toFixed(0) }} đã chi</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.table-dark thead th {
  color: #0a0a0a;
  background: rgba(245, 213, 71, 0.1);
  border-color: rgba(245, 213, 71, 0.2);
}
.table-dark tbody tr {
  background: rgba(245, 213, 71, 0.02);
  border-color: rgba(245, 213, 71, 0.1);
}
.table-dark tbody tr:hover {
  background: rgba(245, 213, 71, 0.05);
}
.card { 
  background: var(--surface); 
  border:1px solid rgba(245, 213, 71, 0.2);
  box-shadow: 0 4px 12px rgba(245, 213, 71, 0.1);
}
.card h3, .card h5 {
  color: var(--blue);
  text-shadow: 0 0 10px rgba(245, 213, 71, 0.3);
}
.card .h3 {
  color: var(--text);
  text-shadow: 0 0 8px rgba(245, 213, 71, 0.2);
}
.card .h6 {
  color: var(--muted);
}
</style>
