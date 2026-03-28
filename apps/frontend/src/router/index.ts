import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Auth
    {
      path: '/login',
      name: 'login',
      component: () => import('@/pages/LoginPage.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/pages/RegisterPage.vue'),
      meta: { requiresAuth: false },
    },

    // App
    {
      path: '/',
      redirect: '/transport',
    },
    {
      path: '/transport',
      name: 'transport',
      component: () => import('@/pages/TransportPage.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/transport/:id',
      name: 'transport-detail',
      component: () => import('@/pages/TransportDetailPage.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/cargo',
      name: 'cargo',
      component: () => import('@/pages/CargoPage.vue'),
      meta: { requiresAuth: true },
    },

    // Fallback
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/pages/NotFoundPage.vue'),
    },
  ],
})

export default router
