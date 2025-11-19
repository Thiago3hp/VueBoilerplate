import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'layout',
      component: () => import('@/layouts/LayBar.vue'),
    },
    {
      // path: '/login',
      // name: 'login',
      // component: () =>import(),
      // esperando o login
    },
 ],
})
export default router
