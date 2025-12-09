<template>
  <div>
    <section class="hero card mb-5 p-5 text-center">
      <div class="row align-items-center">
        <div class="col-lg-7 text-start">
          <h1 class="display-4 mb-3">Le Château — Hương vị Pháp tinh tế</h1>
          <p class="lead" style="color:var(--muted)">Trải nghiệm thực đơn cao cấp, rượu vang tuyển chọn và dịch vụ đẳng cấp trong không gian lãng mạn.</p>
          <div class="mt-4">
            <router-link to="/products" class="btn btn-primary btn-lg me-3">Xem thực đơn</router-link>
            <router-link to="/contact" class="btn btn-ghost" style="color: #ffffff;">Đặt bàn ngay</router-link>
          </div>
        </div>
        <div class="col-lg-5 d-none d-lg-block text-end">
          <div style="max-width:420px;margin-left:auto;">
            <img src="https://thejosie.com/wp-content/uploads/2019/12/Dinner-horz-1024x768.jpg" alt="hero" style="width:100%;height:auto;border-radius:12px;object-fit:cover" />
          </div>
        </div>
      </div>
    </section>

    <section class="mb-4">
      <h3 class="mb-3">Món nổi bật</h3>
      <div class="row g-4">
        <div class="col-sm-6 col-md-4 col-lg-3" v-for="p in featured" :key="p.id">
          <ProductCard :product="p" />
        </div>
      </div>
    </section>

    <!-- Gallery Section -->
    <section class="gallery-section mb-5">
      <h3 class="mb-4 text-center" style="color: var(--blue);">Không gian & Món ăn</h3>
      <div id="galleryCarousel" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-indicators">
          <button type="button" data-bs-target="#galleryCarousel" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#galleryCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#galleryCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
          <button type="button" data-bs-target="#galleryCarousel" data-bs-slide-to="3" aria-label="Slide 4"></button>
        </div>
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" class="d-block w-100" alt="Restaurant interior" style="height: 400px; object-fit: cover; border-radius: 12px;">
            <div class="carousel-caption d-none d-md-block">
              <h5>Không gian lãng mạn</h5>
              <p>Trải nghiệm bữa tối trong không gian sang trọng với ánh đèn vàng ấm áp.</p>
            </div>
          </div>
          <div class="carousel-item">
            <img src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" class="d-block w-100" alt="Fine dining" style="height: 400px; object-fit: cover; border-radius: 12px;">
            <div class="carousel-caption d-none d-md-block">
              <h5>Món ăn tinh tế</h5>
              <p>Các món ăn Pháp được chế biến bởi đầu bếp chuyên nghiệp.</p>
            </div>
          </div>
          <div class="carousel-item">
            <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" class="d-block w-100" alt="Wine selection" style="height: 400px; object-fit: cover; border-radius: 12px;">
            <div class="carousel-caption d-none d-md-block">
              <h5>Bộ sưu tập rượu vang</h5>
              <p>Rượu vang tuyển chọn từ các vùng nho nổi tiếng của Pháp.</p>
            </div>
          </div>
          <div class="carousel-item">
            <img src="https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" class="d-block w-100" alt="Dessert" style="height: 400px; object-fit: cover; border-radius: 12px;">
            <div class="carousel-caption d-none d-md-block">
              <h5>Tráng miệng Pháp</h5>
              <p>Hoàn thiện bữa ăn với những món tráng miệng tinh tế.</p>
            </div>
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#galleryCarousel" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#galleryCarousel" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
    </section>

    <!-- Reviews Section -->
    <section class="reviews-section mb-5">
      <h3 class="mb-4 text-center" style="color: var(--blue);">Ý kiến khách hàng</h3>
      <div class="row g-4">
        <div class="col-md-6 col-lg-4" v-for="review in reviews" :key="review.id">
          <div class="card review-card h-100" style="background: var(--surface); border: 1px solid rgba(245, 213, 71, 0.2); border-radius: 12px; transition: all 0.3s ease;">
            <div class="card-body">
              <div class="d-flex align-items-center mb-3">
                <img :src="review.avatar" :alt="review.name" class="rounded-circle me-3" style="width: 50px; height: 50px; object-fit: cover;">
                <div>
                  <h6 class="mb-0" style="color: var(--blue);">{{ review.name }}</h6>
                  <div class="stars">
                    <span v-for="i in 5" :key="i" style="color: #ffd700;">★</span>
                  </div>
                </div>
              </div>
              <p class="card-text" style="color: var(--muted); font-style: italic;">"{{ review.comment }}"</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="mt-5">
      <div class="card p-4 text-center" style="background: linear-gradient(135deg, rgba(245, 213, 71, 0.1), rgba(212, 175, 55, 0.05)); border: 1px solid rgba(245, 213, 71, 0.3); box-shadow: 0 8px 32px rgba(245, 213, 71, 0.15); border-radius:16px;">
        <h4 class="mb-3" style="color: var(--blue); text-shadow: 0 0 20px rgba(245, 213, 71, 0.4);">Sẵn sàng cho trải nghiệm ẩm thực đẳng cấp?</h4>
        <p class="mb-4" style="color: var(--muted);">Đặt bàn ngay hôm nay để tận hưởng bữa tối không thể quên tại Le Château.</p>
        <router-link to="/contact" class="btn btn-primary btn-lg">Đặt bàn ngay</router-link>
      </div>

    </section>
  </div>
</template>

<script setup>
import ProductCard from '../components/ProductCard.vue'
import { reactive } from 'vue'

const featured = reactive([
  { id: 1, title: 'Foie Gras de Canard', description: 'Scented soy candle', price: 29, image: 'https://d2lswn7b0fl4u2.cloudfront.net/photos/pg-foie-gras-1636905593.jpg' },
  { id: 2, title: 'Ratatouille', description: 'Hand-printed silk', price: 89, image: 'https://th.bing.com/th/id/R.e4a5fd9193d7f24124c9e68bc4112b14?rik=WFpmm9whCwx31Q&riu=http%3a%2f%2fdelishar.com%2fwp-content%2fuploads%2f2016%2f05%2fratatouille.jpg&ehk=OVhLmxIOBGE2izDgnoXkJOeyZWaPkJrUGZWNHAgWLNk%3d&risl=&pid=ImgRaw&r=0' },
  { id: 3, title: 'Magret de Canard', description: 'Handcrafted mug', price: 45, image: 'https://th.bing.com/th/id/R.752b31844075f6463de9fdc566a76b43?rik=9YXPu7olsIoWRQ&riu=http%3a%2f%2fcdn.pratico-pratiques.com%2fapp%2fuploads%2fsites%2f2%2f2018%2f08%2f29100351%2fmagrets-de-canard-caramelises-au-vinaigre-balsamique-et-gelee-de-pommes.jpeg&ehk=BksCXmD2FOkujDvOSulI96BxnAE%2f7tjC9N2q2jfRu2M%3d&risl=&pid=ImgRaw&r=0' },
  { id: 4, title: 'Crème Brûlée', description: 'Swiss movement', price: 249, image: 'https://www.parisperfect.com/blog/wp-content/uploads/2017/11/FO-156263555-creme-brulee-spoon.jpg' }
])
</script>

<style scoped>
.hero { 
  padding: 3rem; 
  border-radius: 16px; 
  animation: fadeInHero 0.8s ease-out;
  background: linear-gradient(135deg, rgba(245, 213, 71, 0.1), rgba(212, 175, 55, 0.05));
  border: 1px solid rgba(245, 213, 71, 0.3);
  box-shadow: 0 8px 32px rgba(245, 213, 71, 0.15);
}
.hero h1 {
  color: var(--blue);
  text-shadow: 0 0 20px rgba(245, 213, 71, 0.4);
}
.hero .lead {
  color: var(--muted);
}
.feature-card { 
  transition: transform 0.3s ease;
  background: var(--surface);
  border: 1px solid #2a2a2a;
}
.feature-card:hover { 
  transform: translateY(-5px);
  border-color: rgba(245, 213, 71, 0.3);
  box-shadow: 0 8px 24px rgba(245, 213, 71, 0.2);
}
.feature-card h5 {
  color: var(--blue);
}

@keyframes fadeInHero {
  from { opacity: 0; transform: translateY(50px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
