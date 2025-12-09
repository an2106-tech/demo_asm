<template>
  <div class="admin-panel row gx-0">
    <aside class="col-md-2 sidebar p-3">
      <div class="brand mb-4">
        <div class="brand-title">Le Château</div>
        <div class="brand-sub">Bảng điều khiển</div>
      </div>
      <nav class="list-group admin-sidebar">
        <router-link to="/admin" class="list-group-item list-group-item-action">Tổng quan</router-link>
        <router-link to="/admin/products" class="list-group-item list-group-item-action">Thực đơn</router-link>
        <router-link to="/admin/orders" class="list-group-item list-group-item-action">Đơn hàng</router-link>
        <router-link to="/admin/users" class="list-group-item list-group-item-action">Khách hàng</router-link>
      </nav>
    </aside>
    <main class="col-md-10 content p-4">
      <div class="content-inner">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
</script>

<style scoped>
.sidebar { 
  background: linear-gradient(180deg, #1a1a1a, #0a0a0a); 
  border-right:1px solid rgba(245, 213, 71, 0.2); 
  min-height:100vh; 
  box-shadow: 2px 0 12px rgba(245, 213, 71, 0.1);
}
.brand-title { 
  font-family: 'Playfair Display', serif; 
  color:var(--blue); 
  font-size:1.15rem;
  text-shadow: 0 0 10px rgba(245, 213, 71, 0.3);
}
.brand-sub { 
  color:var(--muted); 
  font-size:.78rem;
}
.admin-sidebar .list-group-item { 
  background: transparent; 
  color: var(--muted); 
  border: none; 
  padding: .85rem 1rem; 
  transition: all 250ms ease; 
  border-radius: 8px;
}
.admin-sidebar .list-group-item.router-link-active, 
.admin-sidebar .list-group-item.active { 
  background: rgba(245, 213, 71, 0.1); 
  color: var(--text); 
  border-radius:10px; 
  box-shadow: 0 4px 12px rgba(245, 213, 71, 0.15);
  border: 1px solid rgba(245, 213, 71, 0.3);
}
.admin-sidebar .list-group-item:hover { 
  background: rgba(245, 213, 71, 0.05); 
  color: var(--text); 
  transform: translateX(5px);
  border: 1px solid rgba(245, 213, 71, 0.2);
}
.content { 
  background: var(--bg);
}
.content-inner { 
  padding: 0;
}

@media (max-width:768px) { 
  .sidebar { display:none } 
}
</style>
