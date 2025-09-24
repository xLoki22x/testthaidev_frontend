import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import IT081 from './pages/IT081_List.vue'
import IT082 from './pages/IT082_Form.vue'


const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', redirect: '/it-08-1' },
        { path: '/it-08-1', component: IT081 },
        { path: '/it-08-2', component: IT082 }
    ]
})


createApp(App).use(router).mount('#app')