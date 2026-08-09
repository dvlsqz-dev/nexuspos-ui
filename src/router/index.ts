import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    // Placeholder temporal — lo reemplazamos por vistas reales en cada fase futura
    {
      path: '/',
      name: 'home',
      component: () => import('../views/PlaceholderView.vue'),
    },
  ],
})

export default router