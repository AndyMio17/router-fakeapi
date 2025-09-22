
import {createRouter, createWebHistory} from 'vue-router'
import Peru from '../viajes/components/Peru.component.vue'
import Argentina from '../viajes/components/Argentina.component.vue'
import Ecuador from '../viajes/components/Ecuador.component.vue'
import NotFound from '../viajes/components/NotFound.component.vue'

const router = createRouter({
    history: createWebHistory(),
    routes:[

        {path:'/peru/:cod', component: Peru},

        {path:'/argentina', component: Argentina},
        {path:'/ecuador', component: Ecuador},
        {path:'/:pathMatch(.*)*', component:NotFound },
    ]
})

export default router
