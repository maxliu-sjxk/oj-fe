import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login.vue'
import System from '@/views/System.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/oj/login',
      name: 'login',
      component: Login 
    },
    {
      path: '/oj/system',
      name: 'system',
      component: System
    }
  ]
})

export default router
