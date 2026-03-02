import HomeView from '@/components/HomeView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/pokemon',
      name: 'pokemon',
      component: () => import('../components/Pokemon.vue')
    },
    {
      path: '/',
      name: 'home',
      component: () => import('../components/Pokemon.vue')
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../components/About.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../components/Login.vue')
    },
    {
      path: '/pokemon/:name',
      name: 'PokeViews',
      component: () => import('../views/PokeViews.vue')
    }
  ],
})

export default router
