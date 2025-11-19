import './assets/main.css'
import'@/styles/tema-site.css'
import { createApp } from 'vue'
import App from './views/App.vue'
import router from './router'
const app = createApp(App)

app.use(router)

app.mount('#app')
