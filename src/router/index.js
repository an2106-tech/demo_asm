import { createRouter, createWebHistory } from 'vue-router'

const Home = () => import('../pages/Home.vue')
const Products = () => import('../pages/Products.vue')
const ProductDetails = () => import('../pages/ProductDetails.vue')
const About = () => import('../pages/About.vue')
const Contact = () => import('../pages/Contact.vue')

const AdminLayout = () => import('../admin/AdminLayout.vue')
const AdminDashboard = () => import('../admin/Dashboard.vue')
const AdminProducts = () => import('../admin/AdminProducts.vue')
const AdminOrders = () => import('../admin/AdminOrders.vue')
const AdminUsers = () => import('../admin/AdminUsers.vue')

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/products', name: 'Products', component: Products },
  { path: '/products/:id', name: 'ProductDetails', component: ProductDetails, props: true },
  { path: '/about', name: 'About', component: About },
  { path: '/contact', name: 'Contact', component: Contact },
  {
    path: '/admin',
    component: AdminLayout,
    children: [
      { path: '', name: 'AdminDashboard', component: AdminDashboard },
      { path: 'products', name: 'AdminProducts', component: AdminProducts },
      { path: 'orders', name: 'AdminOrders', component: AdminOrders },
      { path: 'users', name: 'AdminUsers', component: AdminUsers }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
