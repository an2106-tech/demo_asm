<template>
  <div class="card p-5 rounded shadow-sm about-card">
    <h2>Về Le Château</h2>
    <p class="muted-small">Le Château là nhà hàng Pháp mang đến trải nghiệm ẩm thực tinh tế, không gian ấm áp và dịch vụ tận tâm.</p>
    <ul class="muted-small">
      <li>Nguyên liệu tươi, chế biến tinh xảo</li>
      <li>Menu đa dạng kèm gợi ý rượu vang</li>
      <li>Đặt bàn và tổ chức sự kiện riêng tư</li>
    </ul>
  </div>
</template>

<script setup>
</script>

<style scoped>
.about-card { 
  animation: fadeInAbout 0.7s ease-out;
  background: var(--surface);
  border: 1px solid rgba(245, 213, 71, 0.2);
  box-shadow: 0 8px 24px rgba(245, 213, 71, 0.1);
}
.about-card h2 {
  color: var(--blue);
  text-shadow: 0 0 15px rgba(245, 213, 71, 0.3);
}
@keyframes fadeInAbout {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
</style>
