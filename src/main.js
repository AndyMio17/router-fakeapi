import { createApp } from 'vue'
import App from './App.vue'
import 'primeicons/primeicons.css'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'

import {Button} from 'primevue'
import router from './router/index.js'

createApp(App)
    .use(PrimeVue,{
        theme: {
            preset: Aura
        }
    })
    .component('pv-Button', Button)
    .use(router)
    .mount('#app')
