<template>
  <footer class="site-footer py-5 mt-5">
    <div class="container">
      <div class="row">
        <div class="col-md-4 footer-col">
          <h5 style="font-family: 'Playfair Display', serif;">Le Château</h5>
          <p class="muted-small">Nhà hàng Pháp sang trọng — ẩm thực tinh tế trong không gian lãng mạn.</p>
          <div class="small muted-small">© 2025 Le Château</div>
        </div>
        <div class="col-md-3 footer-col">
          <h6>Liên hệ</h6>
          <ul class="list-unstyled small">
            <li class="muted-small">Số điện thoại: <strong style="color:var(--blue)">+84 123 456 789</strong></li>
            <li class="muted-small">Email: hello@lechateau.example</li>
            <li class="muted-small">Địa chỉ: 123 Rue Élégante, Hà Nội</li>
          </ul>
        </div>
        <div class="col-md-3 footer-col">
          <h6>Giờ mở cửa</h6>
          <ul class="list-unstyled small muted-small">
            <li>Thứ 2 - Thứ 6: 11:30 - 14:30 / 18:00 - 22:30</li>
            <li>Cuối tuần: 10:00 - 23:00</li>
          </ul>
        </div>
        <div class="col-md-2 footer-col">
          <h6>Đặt bàn</h6>
          <p class="small muted-small">Nhấn nút bên dưới để đặt chỗ ngay.</p>
          <button class="btn btn-primary" @click.prevent="$router.push('/contact')">Đặt bàn</button>
        </div>
      </div>
      <div class="row mt-4">
        <div class="col-12 small text-center muted-small">Maison Française · Designed with Vue + Vite</div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer { 
  font-size: 0.9rem; 
  background: linear-gradient(180deg, rgba(26, 26, 26, 0.5), #0a0a0a); 
  border-top: 1px solid rgba(245, 213, 71, 0.2); 
}
.footer-col { 
  transition: transform 0.3s ease; 
}
.footer-col:hover { 
  transform: translateY(-5px); 
}
.btn { 
  transition: all 0.3s ease; 
}
h5, h6 {
  color: var(--blue) !important;
  text-shadow: 0 0 10px rgba(245, 213, 71, 0.3);
}
</style>
