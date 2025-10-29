import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '',
      name: 'layout',
      component: () => import('@/layouts/LayBar.vue'),
    //   children: [
    //   {
    //     path: '',
    //     name : 'home',
    //     component: () => import('@/views/Home-.vue')
    //   }
    // ]
  }
 ],
})

export default router
