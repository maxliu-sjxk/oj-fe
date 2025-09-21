import { getToken } from '@/utils/cookie'
import { ElMessage } from 'element-plus'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/oj/login'
    },
    {
      path: '/oj/login',
      name: 'login',
      component: () => import('@/views/Login.vue') 
    },
    {
      path: '/oj/system',
      name: 'system',
      component: () => import('@/views/System.vue') 
    },
    {
      path: '/oj/layout',
      name: 'layout',
      component: () => import('@/views/Layout.vue'),
      children: [
        {
          path: 'cuser',
          name: 'cuser',
          component: () => import('@/views/Cuser.vue')
        },
        {
          path: 'exam',
          name: 'exam',
          component: () => import('@/views/Exam.vue')
        },
        {
          path: 'question',
          name: 'question',
          component: () => import('@/views/Question.vue')
        },
        {
          path: 'updateExam',
          name: 'updateExam',
          component: () => import('@/views/UpdateExam.vue')
        }
      ]
    }
  ]
})

router.beforeEach((to, from, next) => {
  if (getToken()) {
    if (to.path === '/oj/login') {
      next({ path: '/oj/layout' })
    } else {
      next()
    }
  } else {
    if (to.path !== '/oj/login') {
      ElMessage.error('请先登录')
      next({ path: '/oj/login' })
    } else {
      next()
    }
  }
})

export default router
