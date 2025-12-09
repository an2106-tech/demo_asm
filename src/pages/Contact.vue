<template>
  <div class="card p-5 rounded shadow-sm contact-card">
    <h2>Liên hệ / Đặt bàn</h2>
    <form @submit.prevent="submit">
      <div class="mb-4">
        <label class="form-label" style="color: #ffffff;">Họ tên</label>
        <input v-model="name" class="form-control" style="animation: fadeInForm 0.6s ease-out;" />
      </div>
      <div class="mb-4">
        <label class="form-label" style="color: #ffffff;">Email</label>
        <input v-model="email" type="email" class="form-control" style="animation: fadeInForm 0.7s ease-out;" />
      </div>
      <div class="mb-4">
        <label class="form-label" style="color: #ffffff;">Tin nhắn / Yêu cầu đặt chỗ</label>
        <textarea v-model="message" class="form-control" rows="4" style="animation: fadeInForm 0.8s ease-out;"></textarea>
      </div>
      <button class="btn btn-primary" style="animation: fadeInForm 0.9s ease-out;">Gửi</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const name = ref('')
const email = ref('')
const message = ref('')
function submit(){
  alert('Form submitted (UI only)')
}
</script>

<style scoped>
.contact-card { 
  animation: fadeInContact 0.7s ease-out;
  background: var(--surface);
  border: 1px solid rgba(245, 213, 71, 0.2);
  box-shadow: 0 8px 24px rgba(245, 213, 71, 0.1);
}
.contact-card h2 {
  color: var(--blue);
  text-shadow: 0 0 15px rgba(245, 213, 71, 0.3);
}
@keyframes fadeInForm {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fadeInContact {
  from { opacity: 0; transform: scale(0.98); }
  to { opacity: 1; transform: scale(1); }
}
</style>
