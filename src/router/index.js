import { createRouter, createWebHistory } from 'vue-router'

import homeView from '@/views/homeView.vue'
import secondView from '@/views/secondView.vue'
import newView from '@/views/newView.vue'
import ProductsView from '@/views/ProductsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: homeView
    },
    {
      path: '/second',
      name: 'Second',
      component: secondView
    },
    {
      path: '/new',
      name: 'New',
      component: newView
    },
    {
      path: '/products/:id',
      name: 'Product',
      component: ProductsView
    }
  ],
})

export default router
