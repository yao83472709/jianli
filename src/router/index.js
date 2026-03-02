import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/Home.vue')
    },
    {
      path: '/normal',
      name: 'normal',
      component: () => import('../views/NormalResume.vue')
    },
    {
      path: '/special',
      name: 'special',
      component: () => import('../views/SpecialResume.vue')
    }
  ]
})

export default router