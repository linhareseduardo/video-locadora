import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../pages/HomeView.vue'
import DefaultLayout from '../layouts/DefaultLayout.vue'
import { useAuthStore } from '@/stores/auth.store'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: DefaultLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: HomeView
        },
        {
          path: 'movies/:id',
          name: 'movie-details',
          component: () => import('@/pages/MovieDetails.vue')
        },
        {
          path: 'login',
          name: 'login',
          component: () => import('@/pages/Login.vue')
        },
        {
          path: 'register',
          name: 'register',
          component: () => import('@/pages/Register.vue')
        },
        {
          path: 'rentals',
          name: 'rentals',
          component: () => import('@/pages/Rental.vue'),
          meta: { requiresAuth: true }
        },
        {
          path: 'admin',
          name: 'admin',
          component: () => import('@/pages/AdminDashboard.vue'),
          meta: { requiresAuth: true, role: 'admin' }
        }
      ]
    }
  ]
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = !!authStore.token
  const userRole = authStore.user?.role

  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'login' })
  } else if (to.meta.role && userRole !== to.meta.role) {
    next({ name: 'home' }) // Or a dedicated "unauthorized" page
  } else {
    next()
  }
})

export default router
