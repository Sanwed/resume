import FrontendView from '@/views/FrontendView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/frontend' },
    { path: '/frontend', name: 'frontend', component: FrontendView },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, top: 96 }
    return { top: 0 }
  },
})

export default router
