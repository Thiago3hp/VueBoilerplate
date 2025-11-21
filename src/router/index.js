import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      name:'home',
      redirect:'/assuntos'
    },
    {
      path: '/assuntos',
      name: 'assuntos',
      component: () => import('@/views/LayBar.vue'),
      meta:{
        title:'Painel de assuntos'
      }
    },
    // {
    //   path: '/login',
    //   name: 'login',
    //   component: () =>import(@/views/Login.vue),
    //   meta: {
    //     title:'Login',
    //     requiresUser: true
    //   }
    //   esperando o login
    // },
    {
      path:'/progresso',
      name:'progresso',
    }
 ],
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Painel de Assuntos'
  next()
})
export default router
